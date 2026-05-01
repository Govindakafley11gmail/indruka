/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    // 🔓 check if route is public
    const isPublic = this.reflector.getAllAndOverride<boolean>(
      'isPublic',
      [context.getHandler(), context.getClass()],
    );

    if (isPublic) {
      return true; // 🚀 skip authentication
    }

    const request = context.switchToHttp().getRequest();
    const token =
      request.cookies?.access_token ||
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      request.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new UnauthorizedException('No token found');
    }
    try {
      const payload = this.jwtService.verify(token, {
        secret: process.env.JWT_ACCESS_SECRET,
      });
      request.user = payload;
      return true;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err: any) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}