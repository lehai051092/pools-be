import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CuratorRequests } from './entity/curator-request.entity';
import { Repository } from 'typeorm';
import { StoreCuratorRequestDto } from './dto/store-curator-request.dto';

@Injectable()
export class CuratorRequestService {
  constructor(
    @InjectRepository(CuratorRequests)
    private readonly curatorRequestsRepository: Repository<CuratorRequests>,
  ) {}

  async storeCuratortRequest(storeCuratorRequestDto: StoreCuratorRequestDto) {
    const saveData = {
      ...storeCuratorRequestDto,
      services: storeCuratorRequestDto.services.join(),
    };
    const request = await this.curatorRequestsRepository.save(saveData);
    return {
      id: request.id,
      created_at: request.created_at,
    };
  }
}
