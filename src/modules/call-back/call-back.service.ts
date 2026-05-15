import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCallBackDto } from './dto/create-call-back.dto';
import { UpdateCallBackDto } from './dto/update-call-back.dto';
import { CallBack } from './entities/call-back.entity';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T | null;
}

@Injectable()
export class CallBackService {
  constructor(
    @InjectRepository(CallBack)
    private readonly callBackRepository: Repository<CallBack>,
  ) {}

  async create(createCallBackDto: CreateCallBackDto): Promise<ApiResponse<CallBack>> {
    try {
      const callBack = this.callBackRepository.create(createCallBackDto);
      const data = await this.callBackRepository.save(callBack);
      return {
        status: 201,
        message: 'CallBack created successfully',
        data,
      };
    } catch (error) {
      return {
        status: 500,
        message: `Failed to create callBack: ${error}`,
        data: null,
      };
    }
  }

  async findAll(): Promise<ApiResponse<CallBack[]>> {
    try {
      const data = await this.callBackRepository.find();
      return {
        status: 200,
        message: 'CallBacks fetched successfully',
        data,
      };
    } catch (error) {
      return {
        status: 500,
        message: `Failed to fetch callBacks: ${error}`,
        data: null,
      };
    }
  }

  async findOne(id: number): Promise<ApiResponse<CallBack>> {
    try {
      const callBack = await this.callBackRepository.findOneBy({ id });
      if (!callBack) {
        return {
          status: 404,
          message: `CallBack #${id} not found`,
          data: null,
        };
      }
      return {
        status: 200,
        message: 'CallBack fetched successfully',
        data: callBack,
      };
    } catch (error) {
      return {
        status: 500,
        message: `Failed to fetch callBack: ${error}`,
        data: null,
      };
    }
  }

  async update(id: number, updateCallBackDto: UpdateCallBackDto): Promise<ApiResponse<CallBack>> {
    try {
      const callBack = await this.callBackRepository.findOneBy({ id });
      if (!callBack) {
        return {
          status: 404,
          message: `CallBack #${id} not found`,
          data: null,
        };
      }
      await this.callBackRepository.update(id, updateCallBackDto);
      const data = await this.callBackRepository.findOneBy({ id });
      return {
        status: 200,
        message: 'CallBack updated successfully',
        data,
      };
    } catch (error) {
      return {
        status: 500,
        message: `Failed to update callBack: ${error}`,
        data: null,
      };
    }
  }

  async remove(id: number): Promise<ApiResponse<null>> {
    try {
      const callBack = await this.callBackRepository.findOneBy({ id });
      if (!callBack) {
        return {
          status: 404,
          message: `CallBack #${id} not found`,
          data: null,
        };
      }
      await this.callBackRepository.delete(id);
      return {
        status: 200,
        message: 'CallBack removed successfully',
        data: null,
      };
    } catch (error) {
      return {
        status: 500,
        message: `Failed to remove callBack: ${error}`,
        data: null,
      };
    }
  }
}