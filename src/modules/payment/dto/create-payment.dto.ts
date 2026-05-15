import { Type } from 'class-transformer';
import {
  IsNumber,
  IsEnum,
  IsOptional,
  IsString,
  IsArray,
  ValidateNested,
  IsDate,
} from 'class-validator';
import { PaymentMethod } from '../entities/payment.entity';

class PaymentDetailDto {
  @IsString()
  amount!: string;

  @IsEnum(PaymentMethod)
  collection_mode!: PaymentMethod;

  @IsOptional()
  @IsString()
  referenceNumber?: string;

  @IsOptional()
  @IsString()
  bankName?: string;
}

export class CreatePaymentDto {
  @IsString()
  booking_id!: string;
  
  @IsNumber()
  collection_amount!: number;

  @Type(() => Date)
  @IsDate()
  collection_date!: Date;
  @IsString()

  registration_no!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PaymentDetailDto)
  transactionDetails!: PaymentDetailDto[];
}
