import { PartialType } from '@nestjs/mapped-types';
import { CreateBookingDto } from './create-booking.dto';
import { Type } from 'class-transformer';
import { IsNumber, IsString, IsDate, IsEnum, IsOptional, IsDateString } from 'class-validator';
import { BookingStatus } from '../entities/booking.entity';

export class UpdateBookingDto extends PartialType(CreateBookingDto) { }

export class BookingUpdateDto {
    @IsString()
    user_name!: string;

    @IsString()
    mobile_number!: string;

    @IsString()
    email!: string;

    @IsNumber()
    adults!: number;


    @IsNumber()
    amount!: number;

}

export class UpdateDto {
    @IsString()
    trip_name!: string;

    @IsString()
    country!: string;

    @IsNumber()
    number_of_travellers!: number;

    @IsNumber()
    total_price!: number;


    @IsNumber()
    paid_amount!: number;
    @IsNumber()
    due_amount!: number;
    @IsString()
    quotation_number!: string;
    @IsString()
    status!: string;
    @IsDateString()
    start_date!: Date;
    @IsDateString()
    end_date!: Date;

}