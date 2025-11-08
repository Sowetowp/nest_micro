import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from '../../../../../libs/config/typeOrm.config';
import { UserController } from './presentation/controller/user.controller';
import { UserService } from './application/user.service';
import { User } from './domain/user.entity';

@Module({
  imports: [TypeOrmModule.forRoot(typeOrmConfig), TypeOrmModule.forFeature([User])],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
