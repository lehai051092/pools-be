import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectRequests } from './entity/project-request.entity';
import { Repository } from 'typeorm';
import { StoreProjectRequestDto } from './dto/store-project-request.dto';

@Injectable()
export class ProjectRequestService {
  constructor(
    @InjectRepository(ProjectRequests)
    private readonly projectRequestsRepository: Repository<ProjectRequests>,
  ) {}

  async storeProjectRequest(storeProjectRequestDto: StoreProjectRequestDto) {
    const request = await this.projectRequestsRepository.save(storeProjectRequestDto);

    return {
      id: request.id,
      created_at: request.created_at,
    };
  }
}
