import { BadGatewayException, HttpException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ethers } from './entity/ethers.entity';
import { StoreEtherDto } from './dto/store-ether.dto';
import { UpdateEtherDto } from './dto/update-ether.dto';
import { getCurrentDate } from '@shared/utils/common.util';

@Injectable()
export class EthersService {
  constructor(
    @InjectRepository(Ethers)
    private readonly ethersRepository: Repository<Ethers>,
  ) {}

  async store(storeEthersDto: StoreEtherDto) {
    try {
      const ether = await this.ethersRepository.save({ ...storeEthersDto });

      return {
        id: ether.id,
        created_at: ether.created_at,
      };
    } catch (error) {
      throw new BadGatewayException(error.message);
    }
  }

  async updateByType(type: string, updateEtherDto: UpdateEtherDto) {
    const ether = await this.findByType(type);
    if (!ether) {
      throw new HttpException('Ether not found', 404);
    }

    try {
      await this.ethersRepository.update({ type }, { ...updateEtherDto });
      return {
        id: ether.id,
        updated_at: getCurrentDate(),
      };
    } catch (error) {
      throw new BadGatewayException(error.message);
    }
  }

  async findByType(type: string) {
    return await this.ethersRepository.findOne({ where: { type } });
  }
}
