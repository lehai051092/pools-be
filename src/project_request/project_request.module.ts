import { Module } from '@nestjs/common';
import { ProjectRequestController } from './project_request.controller';
import { ProjectRequestService } from './project_request.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectRequests } from './entity/project-request.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectRequests])],
  controllers: [ProjectRequestController],
  providers: [ProjectRequestService],
})
export class ProjectRequestModule {}
