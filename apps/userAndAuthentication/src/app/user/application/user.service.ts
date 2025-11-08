import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../domain/user.entity';
import { Repository } from 'typeorm';
import { userResponse } from 'types/proto/userAndAuthentication';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private userRepository: Repository<User>) { }

  async find(): Promise<userResponse> {
    const users = await this.userRepository.find();

    return { users };
  }
}
