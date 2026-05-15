// create-contact.dto.ts
import {
    IsString,
    IsEmail,
    IsOptional,
    IsInt,
    IsDateString,
    IsNotEmpty,
    MaxLength,
    Min,
} from 'class-validator';

export class CreateContactDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    firstName!: string;              // "First Name *"

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    lastName!: string;               // "Last Name *"

    @IsEmail()
    @IsNotEmpty()
    @MaxLength(150)
    email!: string;                  // "Email Address *"

    @IsOptional()
    @IsString()
    @MaxLength(20)
    phone?: string;                 // "Phone / WhatsApp"

    @IsOptional()
    @IsInt()
    @Min(1)
    numberOfTravellers?: number;    // "Number of Travellers"

    @IsOptional()
    @IsInt()
    @Min(1)
    tripDuration?: number;          // "Trip Duration"

    @IsOptional()
    @IsDateString()
    plannedArrivalDate?: string;    // "Planned Arrival Date"

    @IsString()
    @IsNotEmpty()
    message!: string;

    @IsOptional()
    @IsString()
    status?: string;
}