import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CallBackService } from './call-back.service';
import { CallBackController } from './call-back.controller';
import { CallBack } from './entities/call-back.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CallBack])],
  controllers: [CallBackController],
  providers: [CallBackService],
})
export class CallBackModule {}