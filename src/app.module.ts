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
import { BookingModule } from './modules/booking/booking.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { PaymentModule } from './modules/payment/payment.module';
import { AccountTransactionModule } from './modules/account_transaction/account_transaction.module';
import { AccountTransactionDetailsModule } from './modules/account_transaction_details/account_transaction_details.module';
import { ScheduleModule } from '@nestjs/schedule';
import { ContactModule } from './modules/contact/contact.module';
import { CallBackModule } from './modules/call-back/call-back.module';
@Module({
  imports: [
    ScheduleModule.forRoot(), // ← add this

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    ConfigModule.forRoot({
      isGlobal: true, // 🔥 IMPORTANT
    }),
  TypeOrmModule.forRoot({
  type: process.env.DB_TYPE as 'postgres' | 'mysql',

  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),

  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  autoLoadEntities: true,

  synchronize: process.env.NODE_ENV === 'development',

  ssl: false,

  extra: {
    max: 100,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  },
}),
    // TypeOrmModule.forRoot({
    //   type: 'postgres',
    //   host: 'localhost',
    //   port: 5432,
    //   username: 'postgres',
    //   password: 'postgres',
    //   database: 'tripease',
    //   autoLoadEntities: true,
    //   synchronize: true, // ❗ only for development

    //   extra: {
    //     max: 1000,
    //     idleTimeoutMillis: 30000,
    //     connectionTimeoutMillis: 2000,
    //   },
    // }),
    JwtModule.register({
      secret: process.env.JWT_ACCESS_SECRET,
      signOptions: { expiresIn: '15m' }, // access token
    }),

    AccessManagementModule,
    MasterModule,
    BookingModule,
    DocumentsModule,
    PaymentModule,
    AccountTransactionModule,
    AccountTransactionDetailsModule,
    ContactModule,
    CallBackModule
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
export class AppModule { }