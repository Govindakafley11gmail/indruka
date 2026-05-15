/* eslint-disable prettier/prettier */
import {
    IsArray,

    IsNumber,
    ValidateNested,
    IsString,
    IsEnum,
    IsOptional,
    IsDate,
} from 'class-validator';
import { Type } from 'class-transformer';
import { BookingStatus } from '../entities/booking.entity';

export class CreateBookingPartyDto {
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


export class CreateBookingDto {
    @IsNumber()
    number_of_travellers!: number;

    @IsString()
    trip_name!: string;

    @IsString()
    country!: string;

    @Type(() => Date)
    @IsDate()
    start_date!: Date;

    @Type(() => Date)
    @IsDate()
    end_date!: Date;

    @IsEnum(BookingStatus)
    @IsOptional()
    status?: BookingStatus;

    // 🔥 optional because system generates it


    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateBookingPartyDto)
    parties!: CreateBookingPartyDto[];
}


