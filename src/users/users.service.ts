import { BadRequestException, HttpException, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entity/user.entity';
import { StoreUserDto } from './dto/store-user.dto';
import { getCurrentDate } from '../../shared/utils/common.util';
import { CloudflareService } from '../cloudflare/cloudflare.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @Inject(CloudflareService)
    private cloudflareService: CloudflareService,
  ) {}

  async store(storeUserDto: StoreUserDto) {
    const isDuplicateWalletAddress = await this.userRepository.findOneBy({
      wallet_address: storeUserDto.wallet_address,
    });
    if (isDuplicateWalletAddress) {
      throw new BadRequestException(
        'Wallet address already exists. Please use a different address.',
      );
    }

    const user = await this.userRepository.save(storeUserDto);
    return {
      wallet_address: user.wallet_address,
      created_at: user.created_at,
    };
  }

  async findByWalletAddress(wallet_address: string) {
    return await this.userRepository.findOneBy({ wallet_address });
  }

  async update(req, data: any, avatar: Express.Multer.File): Promise<User[]> {
    let dataUpdate = {};
    const isDevelopment =
      process.env.NODE_ENV !== 'staging' && process.env.NODE_ENV !== 'production';

    if (avatar && !isDevelopment) {
      const filename = await this.cloudflareService.uploadObject(avatar);
      dataUpdate = {
        avatar: filename,
      };
    }

    const id = req.user.id;
    const userEdit = await this.userRepository.findOne({
      where: { id },
    });

    const user = await this.userRepository.findOne({
      where: { username: data.username },
    });

    if (!userEdit) {
      throw new HttpException('User not found', 404);
    }

    if (user && user.id != id) {
      throw new HttpException('Username already taken', 422);
    }

    try {
      return await this.userRepository.save({
        ...userEdit,
        ...data,
        ...dataUpdate,
      });
    } catch (error) {
      throw new HttpException(error.message, error.status);
    }
  }

  async remove(wallet_address: string) {
    const user = await this.findByWalletAddress(wallet_address);
    if (!user) {
      throw new BadRequestException("Oops! Looks like that user doesn't exist.");
    }

    await this.userRepository.delete({ wallet_address });

    return {
      wallet_address,
      deleted_at: getCurrentDate(),
    };
  }
}
