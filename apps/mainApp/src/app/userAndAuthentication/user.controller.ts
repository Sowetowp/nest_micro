import { Controller, Get, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import {USER_SERVICE_NAME, USERS_PACKAGE_NAME, userServiceClient } from 'types/proto/userAndAuthentication';

@Controller('user')
export class UserController implements OnModuleInit {
    private userService: userServiceClient;
    constructor(@Inject(USERS_PACKAGE_NAME) private client: ClientGrpc){}
    onModuleInit() {
        this.userService = this.client.getService<userServiceClient>(USER_SERVICE_NAME)
    }
    @Get()
    find(){
        return this.userService.find({})
    }
}