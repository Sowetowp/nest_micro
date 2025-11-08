import { Controller } from '@nestjs/common';
import { Observable } from 'rxjs';
import { walletRequest, walletResponse, walletServiceController, walletServiceControllerMethods } from 'types/proto/wallets';

@Controller('wallet')
@walletServiceControllerMethods()
export class WalletController implements walletServiceController {
    getWallet(request: walletRequest): Promise<walletResponse> | Observable<walletResponse> | walletResponse {
        return {
            walletId: 12,
            name: "wallet",
            balance: 1000
        }
    }
}
