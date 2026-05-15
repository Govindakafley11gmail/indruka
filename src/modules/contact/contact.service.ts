import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { Contact } from './entities/contact.entity';

interface ServiceResponse<T> {
  status: boolean;
  message: string;
  data: T | null;
}

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(Contact)
    private readonly contactRepository: Repository<Contact>,
  ) {}

  async create(createContactDto: CreateContactDto) {
    try {
      const contact = this.contactRepository.create(createContactDto);
      const data = await this.contactRepository.save({
        ...contact,
        status: 'Active'
      });
      return {
        status: true,
        message: 'Contact created successfully',
        data,
      };
    } catch (error) {
      throw new InternalServerErrorException({
        status: false,
        message: 'Failed to create contact',
        data: null,
      });
    }
  }

  async findAll() {
    try {
      const data = await this.contactRepository.find({
        where:{status:'Active'},
        order: { createdAt: 'DESC' },
      });
      return {
        status: true,
        message: 'Contacts fetched successfully',
        data,
      };
    } catch (error) {
      throw new InternalServerErrorException({
        status: false,
        message: 'Failed to fetch contacts',
        data: null,
      });
    }
  }

  async findOne(id: number){
    try {
      const contact = await this.contactRepository.findOne({ where: { id } });
      if (!contact) {
        throw new NotFoundException({
          status: false,
          message: `Contact #${id} not found`,
          data: null,
        });
      }
      return {
        status: true,
        message: 'Contact fetched successfully',
        data: contact,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException({
        status: false,
        message: 'Failed to fetch contact',
        data: null,
      });
    }
  }

  async update(id: number, updateContactDto: UpdateContactDto) {
    try {
      const contact = await this.contactRepository.findOne({ where: { id } });
      if (!contact) {
        throw new NotFoundException({
          status: false,
          message: `Contact #${id} not found`,
          data: null,
        });
      }
      Object.assign(contact, updateContactDto);
      const data = await this.contactRepository.save(contact);
      return {
        status: true,
        message: 'Contact updated successfully',
        data,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException({
        status: false,
        message: 'Failed to update contact',
        data: null,
      });
    }
  }

  async remove(id: number) {
    try {
      const contact = await this.contactRepository.findOne({ where: { id } });
      if (!contact) {
        throw new NotFoundException({
          status: false,
          message: `Contact #${id} not found`,
          data: null,
        });
      }
      await this.contactRepository.remove(contact);
      return {
        status: true,
        message: `Contact #${id} removed successfully`,
        data: null,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException({
        status: false,
        message: 'Failed to remove contact',
        data: null,
      });
    }
  }
}