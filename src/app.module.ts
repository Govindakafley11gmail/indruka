/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AccessManagementModule } from './modules/access-management/access-management.module';
import { JwtAuthGuard } from './authGrard/JwtAuthGuard';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { MasterModule } from './modules/master/master.module';
@Module({
  imports: [
     // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
     ConfigModule.forRoot({
      isGlobal: true, // 🔥 IMPORTANT
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'tripease',
      autoLoadEntities: true,
      synchronize: true, // ❗ only for development
    }),
     JwtModule.register({
      secret:  process.env.JWT_ACCESS_SECRET,
      signOptions: { expiresIn: '15m' }, // access token
    }),

    AccessManagementModule,
    MasterModule
  ],

  controllers: [AppController],

  providers: [
    AppService,

    // 🔐 GLOBAL AUTH GUARD
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}