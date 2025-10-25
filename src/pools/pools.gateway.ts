import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PoolsService } from './pools.service';
import { corsConfig } from '@config/cors.config';
import { IPaginationOptions } from 'nestjs-typeorm-paginate';
import { ClientInfo } from '@shared/utils/client-info';
import { IRequestPoolDetailData } from './pool.interface';
import { SortOrder, TradeType } from '@shared/enums/common.enum';
import { ConfigService } from '@nestjs/config';
import isEqual from 'lodash/isEqual';

@WebSocketGateway({
  cors: {
    origin: corsConfig.origin,
    methods: corsConfig.methods,
    allowedHeaders: corsConfig.allowedHeaders,
    credentials: corsConfig.credentials,
  },
})
export class PoolsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private intervalId: NodeJS.Timeout;
  private clients: Map<string, ClientInfo> = new Map();

  constructor(
    private readonly poolsService: PoolsService,
    private readonly configService: ConfigService,
  ) {}

  afterInit() {
    // Initialized
    this.startPeriodicEmissions();
  }

  handleConnection(client: Socket) {
    // Client connected
    this.clients.set(client.id, new ClientInfo(client));
    if (!this.intervalId) {
      this.startPeriodicEmissions();
    }
  }

  handleDisconnect(client: Socket) {
    // Client disconnected
    this.clients.delete(client.id);
    if (this.clients.size === 0) {
      this.stopPeriodicEmissions();
    }
  }

  @SubscribeMessage('set_pagination')
  async handleSetPagination(
    @MessageBody() pagination: IPaginationOptions,
    @ConnectedSocket() client: Socket,
  ) {
    const clientInfo = this.clients.get(client.id);
    if (clientInfo) {
      clientInfo.pagination = pagination;
      await this.sendUpdatedData(client);
    }
  }

  @SubscribeMessage('request_pool_detail_data')
  async handleRequestChartData(
    @MessageBody() requestPoolDetailData: IRequestPoolDetailData,
    @ConnectedSocket() client: Socket,
  ) {
    const clientInfo = this.clients.get(client.id);
    if (clientInfo) {
      const isComplete = await this.checkIfPoolComplete(requestPoolDetailData.contract_address);
      if (isComplete) {
        client.emit('pool_complete', { message: 'This pool has already completed.' });
        client.disconnect();
        return;
      }

      clientInfo.request_pool_detail_data = requestPoolDetailData;
      await this.sendUpdatedData(client);
    }
  }

  getEpoch(timestampz: number) {
    return Math.floor(timestampz / 1000);
  }

  private async checkIfPoolComplete(contractAddress: string): Promise<boolean> {
    const pool = await this.poolsService.findPoolInformation(contractAddress);
    return pool.liquidity_info.endTime < this.getEpoch(new Date().getTime());
  }

  private async sendUpdatedData(client: Socket) {
    const clientInfo = this.clients.get(client.id);
    if (!clientInfo) return;

    try {
      if (clientInfo.hasPagination()) {
        const pagination = clientInfo.pagination;
        const livePoolsData = await this.poolsService.getToLivePools(pagination);
        client.emit('live_pools_data', livePoolsData);

        const completedPoolsData = await this.poolsService.getCompletePools(pagination);
        client.emit('completed_pools_data', completedPoolsData);
      }

      const dataToSend: any = {};
      if (clientInfo.hasRequestPoolDetailData()) {
        await this.handlePoolDetails(clientInfo, dataToSend);
      }

      if (Object.keys(dataToSend).length > 0) {
        client.emit('pool_detail_data', dataToSend);
      }
    } catch (error) {
      console.error('Error sending updated data:', error);
    }
  }

  private async handlePoolDetails(clientInfo: ClientInfo, dataToSend: any) {
    const { contract_address, request_chart_data, request_trade_histories } =
      clientInfo.request_pool_detail_data;

    const [pool_statistics_data, pool_chart_data, pool_trade_histories_data] = await Promise.all([
      this.poolsService.getPoolStatistics(contract_address),
      this.poolsService.getChartData(
        contract_address,
        request_chart_data?.liquidity_info,
        request_chart_data?.pool_key,
      ),
      this.poolsService.findTradesInPool(
        contract_address,
        request_trade_histories?.pagination || { page: 1, limit: 10 },
        request_trade_histories?.trade_type || TradeType.ALL,
        SortOrder.DESC,
      ),
    ]);

    if (!isEqual(clientInfo.previousPoolStatisticsData, pool_statistics_data)) {
      dataToSend.pool_statistics_data = pool_statistics_data;
      clientInfo.previousPoolStatisticsData = pool_statistics_data;
    }

    if (!isEqual(clientInfo.previousPoolChartData, pool_chart_data)) {
      dataToSend.pool_chart_data = pool_chart_data;
      clientInfo.previousPoolChartData = pool_chart_data;
    }

    if (!isEqual(clientInfo.previousPoolTradeHistoriesData, pool_trade_histories_data)) {
      dataToSend.pool_trade_histories_data = pool_trade_histories_data;
      clientInfo.previousPoolTradeHistoriesData = pool_trade_histories_data;
    }
  }

  private startPeriodicEmissions() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.intervalId = setInterval(async () => {
      for (const clientInfo of this.clients.values()) {
        await this.sendUpdatedData(clientInfo.socket);
      }
    }, this.configService.get<number>('WEBSOCKET_TIMEOUT'));
  }

  private stopPeriodicEmissions() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
