import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from '../../application/user.service';
import { of } from 'rxjs'; 
import { userRequest, userResponse } from 'types/proto/userAndAuthentication'; 

describe('UserController', () => {
  let userController: UserController;
  let userService: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: {
            find: jest.fn().mockResolvedValue([{ id: 1, name: 'John Doe' }]), 
          },
        },
      ],
    }).compile();

    userController = module.get<UserController>(UserController);
    userService = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(userController).toBeDefined();
  });

  describe('find', () => {
    it('should return an array of users', async () => {
      const result = await userController.find({} as userRequest); 
      expect(result).toEqual([{ id: 1, name: 'John Doe' }]);
      expect(userService.find).toHaveBeenCalledTimes(1);
    });

    it('should call userService.find and return an observable', () => {
      const result = userController.find({} as userRequest);
      expect(result).toBeInstanceOf(Promise); 
    });
  });
});
