import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Curator } from './entity/curator.entity';
import { StoreCuratorDto } from './dto/store-curator.dto';

@Injectable()
export class CuratorsService {
  constructor(
    @InjectRepository(Curator)
    private readonly curatorsRepository: Repository<Curator>,
  ) {}

  async store(storeCuratorDto: StoreCuratorDto) {
    const curator = await this.curatorsRepository.save({
      ...storeCuratorDto,
      pools: [],
    });

    return {
      id: curator.id,
      created_at: curator.created_at,
    };
  }

  async findById(id: number) {
    const curator = await this.curatorsRepository.findOneBy({ id });
    if (!curator) {
      throw new NotFoundException(`Curator with id ${id} not found`);
    }

    return curator;
  }

  async findAll() {
    return await this.curatorsRepository.find({ select: ['id', 'name', 'avatar'] });
  }

  async getCuratorsWithPools(page: number, limit: number) {
    const skip = (page - 1) * limit;
    return this.curatorsRepository.find({
      take: limit,
      skip,
      relations: ['pools'],
      select: {
        id: true,
        name: true,
        avatar: true,
        bio: true,
        social_links: true,
        pools: {
          id: true,
          project_name: true,
          ticker: true,
          start_date: true,
          chain_token: {
            name: true,
            logo: true,
          },
          chain_collateral: {
            name: true,
            logo: true,
          },
        },
      },
    });
  }
}
