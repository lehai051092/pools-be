import { Module } from '@nestjs/common';
import { CuratorRequestController } from './curator_request.controller';
import { CuratorRequestService } from './curator_request.service';
import { CuratorRequests } from './entity/curator-request.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([CuratorRequests])],
  controllers: [CuratorRequestController],
  providers: [CuratorRequestService],
})
export class CuratorRequestModule {}
