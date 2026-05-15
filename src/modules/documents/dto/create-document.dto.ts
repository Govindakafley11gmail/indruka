/* eslint-disable prettier/prettier */
import { IsEnum, IsOptional, IsString, IsDateString } from 'class-validator';

export enum DocumentType {
  PASSPORT = 'PASSPORT',
  VISA = 'VISA',
  OTHER = 'OTHER',
}

export class CreateDocumentDto {
  @IsEnum(DocumentType)
  type!: DocumentType;



  @IsOptional()
  @IsString()
  document_number?: string;

  @IsOptional()
  @IsDateString()
  expiry_date?: string;

  // 🔥 link to traveller
  @IsString()
  party_id!: string;


}