import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { WALLETS_PACKAGE_NAME } from './../../../../types/proto/wallets';
import { join } from 'path';
import { WalletController } from './wallet/wallet.controller';
import { UserController } from './userAndAuthentication/user.controller';
import { USERS_PACKAGE_NAME } from './../../../../types/proto/userAndAuthentication';
@Module({
  imports: [
    ClientsModule.register([
      {
        name: USERS_PACKAGE_NAME,
        transport: Transport.GRPC,
        options: {
          package: USERS_PACKAGE_NAME,
          protoPath: join(__dirname, 'proto/userAndAuthentication.proto'),
        },
      },
      {
        name: WALLETS_PACKAGE_NAME,
        transport: Transport.GRPC,
        options: {
          package: WALLETS_PACKAGE_NAME,
          protoPath: join(__dirname, 'proto/wallets.proto'),
        },
      }
    ]),
  ],
  controllers: [AppController, WalletController, UserController],
  providers: [AppService],
})
export class AppModule {}
