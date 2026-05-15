import { PartialType } from '@nestjs/mapped-types';
import { CreateCallBackDto } from './create-call-back.dto';

export class UpdateCallBackDto extends PartialType(CreateCallBackDto) {}
