import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  ParseFilePipeBuilder,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  Request,
} from '@nestjs/common';
import { StoreUserDto } from './dto/store-user.dto';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ResponseMessage } from '@shared/decorators/common.decorator';
import { exampleErrorResponse, exampleSuccessResponse } from '@shared/utils/common.util';
import { ErrorResponseDto } from '@shared/dto/common.dto';
import { UserMock } from '@shared/utils/mocks/user.mock';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { User } from './entity/user.entity';
import { multerOptions } from '@config/multer.config';

const isDevelopment = process.env.NODE_ENV !== 'staging' && process.env.NODE_ENV !== 'production';
@Controller('users')
@ApiTags('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @ResponseMessage('Store new a user')
  @Post()
  @ApiOperation({ summary: 'Store new a user' })
  @ApiResponse(exampleSuccessResponse(HttpStatus.CREATED, 'Store new a user', UserMock.store))
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async store(@Body() storeUserDto: StoreUserDto) {
    return this.userService.store(storeUserDto);
  }

  @ResponseMessage('Get user by wallet_address')
  @Get(':wallet_address')
  @ApiOperation({ summary: 'Get user by wallet_address' })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.OK,
      'Get user by wallet_address',
      UserMock.getByWalletAddress,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  findOne(@Param('wallet_address') wallet_address: string) {
    return this.userService.findByWalletAddress(wallet_address);
  }

  @ResponseMessage('Delete a user by wallet_address')
  @Delete(':wallet_address')
  @ApiOperation({ summary: 'Delete a user by wallet_address' })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.OK,
      'Delete a user by wallet_address',
      UserMock.deleteByWalletAddress,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async remove(@Param('wallet_address') wallet_address: string) {
    return this.userService.remove(wallet_address);
  }

  @ResponseMessage('Update user successfully')
  @ApiOperation({ summary: 'Update a user' })
  @ApiResponse(
    exampleSuccessResponse(HttpStatus.OK, 'Update user successfully', UserMock.updateUser),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  @UseGuards(JwtAuthGuard)
  @Post('/profile')
  @UseInterceptors(
    isDevelopment ? FileInterceptor('avatar', multerOptions) : FileInterceptor('avatar'),
  )
  async updateUser(
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({
          fileType: '(png|jpe?g|webp|gif)',
        })
        .addMaxSizeValidator({
          maxSize: 5 * 1024 * 1024,
        })
        .build({
          errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
          fileIsRequired: false,
        }),
    )
    avatar: Express.Multer.File,
    @Body() data: UpdateUserDto,
    @Request() req,
  ): Promise<User[]> {
    return this.userService.update(req, data, avatar);
  }
}
