/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */
import {USERS_PACKAGE_NAME} from "./../../../types/proto/userAndAuthentication";
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { join } from 'path';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.GRPC,
    options: {
      url: '0.0.0.0:5001',
      package: USERS_PACKAGE_NAME,
      protoPath: join(__dirname, 'proto/userAndAuthentication.proto'),
    }
  });

  await app.listen();

  Logger.log(
    `🚀 User Application is running on gRPC channel`
  );
}

bootstrap();
