import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Test, TestingModule } from '@nestjs/testing';
import { IS_PUBLIC_KEY } from '@shared/decorators/common.decorator';
import { JwtAuthGuard } from '../../src/auth/jwt/jwt-auth.guard';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;
  let reflector: Reflector;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtAuthGuard,
        {
          provide: Reflector,
          useValue: {
            getAllAndOverride: jest.fn(),
          },
        },
      ],
    }).compile();

    guard = module.get<JwtAuthGuard>(JwtAuthGuard);
    reflector = module.get<Reflector>(Reflector);
  });

  it('should be defined', () => {
    expect(guard).toBeDefined();
  });

  describe('canActivate', () => {
    it('should return true if isPublic is true', () => {
      const context = createMock<ExecutionContext>({
        getHandler: jest.fn(),
        getClass: jest.fn(),
      });
      jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(true);

      const result = guard.canActivate(context);
      expect(result).toBe(true);
      expect(reflector.getAllAndOverride).toHaveBeenCalledWith(IS_PUBLIC_KEY, [
        context.getHandler(),
        context.getClass(),
      ]);
    });
  });

  describe('handleRequest', () => {
    it('should throw UnauthorizedException if no user is provided', () => {
      expect(() => guard.handleRequest(null, null, null)).toThrow(
        new UnauthorizedException(
          'No token provided. Please include a token in your request headers.',
        ),
      );
    });

    it('should return user if no error occurs', () => {
      const user = { id: 1, username: 'test' };
      const result = guard.handleRequest(null, user, null);
      expect(result).toBe(user);
    });

    it('should throw error if err is provided', () => {
      const err = new Error('Test error');
      expect(() => guard.handleRequest(err, null, null)).toThrow(err);
    });
  });
});

// Mock function for ExecutionContext
function createMock<T>(mockImplementation: Partial<T> = {}): T {
  const mock: Partial<T> = mockImplementation;
  return mock as T;
}
