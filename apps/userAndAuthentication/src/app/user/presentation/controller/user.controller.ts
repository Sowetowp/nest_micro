import { Controller } from '@nestjs/common';
import { UserService } from '../../application/user.service';
import { userRequest, userResponse, userServiceController, userServiceControllerMethods } from 'types/proto/userAndAuthentication';
import { Observable } from 'rxjs';

@Controller("users")
@userServiceControllerMethods()
export class UserController implements userServiceController {
  constructor(private readonly userService: UserService) {}
  find(request: userRequest): Promise<userResponse> | Observable<userResponse> | userResponse {
    console.log("first")

    return this.userService.find();
  }
}
