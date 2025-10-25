import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { AuthService } from '../../src/auth/auth.service';
import { LoginDto } from '../../src/auth/dto/login.dto';
import { EthersService } from '../../src/ethers/ethers.service';
import { UsersService } from '../../src/users/users.service';
import { User } from '../../src/users/entity/user.entity';

describe('AuthService', () => {
  let authService: AuthService;
  let usersService: UsersService;
  let configService: ConfigService;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: EthersService,
          useValue: {
            verifyMessage: jest.fn(),
          },
        },
        {
          provide: UsersService,
          useValue: {
            findByWalletAddress: jest.fn(),
            store: jest.fn(),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn(),
            verify: jest.fn(),
            decode: jest.fn(),
          },
        },
        {
          provide: CACHE_MANAGER,
          useValue: {
            get: jest.fn(),
            set: jest.fn(),
            del: jest.fn(),
          },
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
    configService = module.get<ConfigService>(ConfigService);
    jwtService = module.get<JwtService>(JwtService);
  });

  it('should be defined', () => {
    expect(authService).toBeDefined();
  });

  describe('login', () => {
    it('should return token if user is found', async () => {
      const user: User = {
        id: 1,
        username: '0x8D1',
        wallet_address: '0x8D1f213d40f9C5ce768f2ee338CB38149fa065C5',
        signature:
          '0xbcb07c3db8064b7145977eb618bc693d0d5c201099df2968f28680e30b32ced51b3ec23f121ba7c579dfc1d1d0e416e4aa9447ec08f298c4394e750530fd107e1b',
        description: 'description',
        avatar: 'avatar_url',
        created_at: new Date(),
        updated_at: new Date(),
      };

      jest.spyOn(usersService, 'findByWalletAddress').mockResolvedValue(user);
      jest.spyOn(authService, 'generateToken').mockResolvedValue({
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
        expires_in: 1200,
        user: {
          id: 1,
          username: '0x8D1',
          wallet_address: '0x8D1f213d40f9C5ce768f2ee338CB38149fa065C5',
        },
      });

      const loginDto: LoginDto = {
        wallet_address: '0x8D1',
      };

      const result = await authService.login(loginDto);
      expect(result).toEqual({
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
        expires_in: 1200,
        user: {
          id: 1,
          username: '0x8D1',
          wallet_address: '0x8D1f213d40f9C5ce768f2ee338CB38149fa065C5',
        },
      });
    });

    it('should store and return token if user is not found', async () => {
      const user: User = {
        id: 1,
        username: '0x8D1',
        wallet_address: '0x8D1f213d40f9C5ce768f2ee338CB38149fa065C5',
        signature:
          '0xbcb07c3db8064b7145977eb618bc693d0d5c201099df2968f28680e30b32ced51b3ec23f121ba7c579dfc1d1d0e416e4aa9447ec08f298c4394e750530fd107e1b',
        description: 'description',
        avatar: 'avatar_url',
        created_at: new Date(),
        updated_at: new Date(),
      };

      jest.spyOn(usersService, 'findByWalletAddress').mockResolvedValue(null);
      jest.spyOn(usersService, 'store').mockResolvedValue(user);
      jest.spyOn(authService, 'generateToken').mockResolvedValue({
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
        expires_in: 1200,
        user: {
          id: 1,
          username: '0x8D1',
          wallet_address: '0x8D1f213d40f9C5ce768f2ee338CB38149fa065C5',
        },
      });

      const loginDto: LoginDto = {
        wallet_address: '0x8D1',
      };

      const result = await authService.login(loginDto);
      expect(result).toEqual({
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
        expires_in: 1200,
        user: {
          id: 1,
          username: '0x8D1',
          wallet_address: '0x8D1f213d40f9C5ce768f2ee338CB38149fa065C5',
        },
      });
    });
  });

  describe('generateToken', () => {
    it('should return access token and payload', async () => {
      const user: User = {
        id: 1,
        username: '0x8D1',
        wallet_address: '0x8D1f213d40f9C5ce768f2ee338CB38149fa065C5',
        signature:
          '0xbcb07c3db8064b7145977eb618bc693d0d5c201099df2968f28680e30b32ced51b3ec23f121ba7c579dfc1d1d0e416e4aa9447ec08f298c4394e750530fd107e1b',
        description: 'description',
        avatar: 'avatar_url',
        created_at: new Date(),
        updated_at: new Date(),
      };

      const payload = {
        username: '0x8D1',
        wallet_address: '0x8D1f213d40f9C5ce768f2ee338CB38149fa065C5',
        id: 1,
      };
      const expiresIn = 1200;

      jest.spyOn(configService, 'get').mockReturnValue('20m');
      jest.spyOn(jwtService, 'sign').mockReturnValue('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');

      const result = await authService.generateToken(user);
      expect(result).toEqual({
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
        expires_in: expiresIn,
        user: payload,
      });
    });
  });
});
