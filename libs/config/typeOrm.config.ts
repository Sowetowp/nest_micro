import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from 'apps/userAndAuthentication/src/app/user/domain/user.entity';
import * as path from 'path';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: "",
  port: 16950,
  username: '',
  password: '',
  database: 'defaultdb',
  entities: [User],
  synchronize: true,
  ssl: true,
  extra: {
    ssl: {
      rejectUnauthorized: false
    }
  }
};
