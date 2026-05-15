import { IsOptional, IsString } from "class-validator";

export class CreateCallBackDto {
    @IsString()

    name!: string;
    @IsString()

    contact!: string;

    @IsOptional()

    @IsString()
    status?: string;
}