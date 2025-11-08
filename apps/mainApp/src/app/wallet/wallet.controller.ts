import { Controller, Get, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { WALLET_SERVICE_NAME, WALLETS_PACKAGE_NAME, walletServiceClient } from 'types/proto/wallets';

@Controller('wallet')
export class WalletController implements OnModuleInit {
    private walletService: walletServiceClient;
    constructor(@Inject(WALLETS_PACKAGE_NAME) private client: ClientGrpc){}
    onModuleInit() {
        this.walletService = this.client.getService<walletServiceClient>(WALLET_SERVICE_NAME)
    }
    @Get()
    findOne(){
        return this.walletService.getWallet({walletId: 12})
    }
}
