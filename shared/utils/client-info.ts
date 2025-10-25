import { Socket } from 'socket.io';
import { IPaginationOptions } from 'nestjs-typeorm-paginate';
import { IRequestPoolDetailData } from '../../src/pools/pool.interface';

export class ClientInfo {
  socket: Socket;
  pagination?: IPaginationOptions;
  request_pool_detail_data?: IRequestPoolDetailData;

  previousLivePoolsData?: any;
  previousCompletedPoolsData?: any;
  previousPoolStatisticsData?: any;
  previousPoolChartData?: any;
  previousPoolTradeHistoriesData?: any;

  constructor(
    socket: Socket,
    pagination?: IPaginationOptions,
    request_pool_detail_data?: IRequestPoolDetailData,
  ) {
    this.socket = socket;
    this.pagination = pagination;
    this.request_pool_detail_data = request_pool_detail_data;
  }

  hasPagination(): boolean {
    return this.pagination != null;
  }

  hasRequestPoolDetailData(): boolean {
    return this.request_pool_detail_data != null;
  }
}
