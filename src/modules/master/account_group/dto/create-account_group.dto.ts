import { IsString, IsUUID } from 'class-validator';

export class CreateAccountGroupDto {
  // 📌 Group name (Cash, Bank, Revenue, etc.)
  @IsString()
  name!: string;
}