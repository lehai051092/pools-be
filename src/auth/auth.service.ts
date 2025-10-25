import { Injectable } from '@nestjs/common';
import ms from 'ms';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { User } from '../users/entity/user.entity';
import { IAuth } from './auth.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    let user = await this.usersService.findByWalletAddress(loginDto.wallet_address);
    if (!user) {
      const userStore = await this.usersService.store({
        username: loginDto.wallet_address.substring(0, 5),
        wallet_address: loginDto.wallet_address,
      });

      user = await this.usersService.findByWalletAddress(userStore.wallet_address);
    }

    return await this.generateToken(user);
  }

  generateToken = async (user: User) => {
    const { username, wallet_address, id } = user;
    const payload: IAuth = { username, wallet_address, id };
    const expires_in = ms(this.configService.get<string>('JWT_ACCESS_TOKEN_EXPIRATION')) / 1000;

    return {
      access_token: this.jwtService.sign(payload),
      expires_in,
      user: payload,
    };
  };
}
