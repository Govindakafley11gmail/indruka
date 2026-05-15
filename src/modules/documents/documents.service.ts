/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
import { Document } from './entities/document.entity';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(Document)
    private readonly documentRepo: Repository<Document>,
  ) {}

  // ✅ CREATE DOCUMENT
async create(createDocumentDto: CreateDocumentDto, filePath: string) {
  try {
    const { party_id, ...rest } = createDocumentDto; // 👈 destructure party_id out

    const document = this.documentRepo.create({
      ...rest,
      file: filePath,
      partyId: party_id, // 👈 map snake_case → camelCase to match entity
    });

    const response = await this.documentRepo.save(document);

    return {
      success: true,
      message: 'Created successfully',
      data: response,
    };
  } catch (error) {
    console.error(error);
    throw new InternalServerErrorException('Failed to create document');
  }
}
  // ✅ GET ALL DOCUMENTS
  async findAll() {
    try {
      const response = await this.documentRepo.find({
        relations: ['party'],
        order: { id: 'DESC' },
      });

      return {
        success: true,
        message: 'Fetched successfully',
        data: response,
      };
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch documents');
    }
  }

  // ✅ GET BY PARTY ID
  async findAllByPartyId(partyId: string) {
    try {
      const response = await this.documentRepo.find({
        where: {
          party: { id: partyId },
        },
        relations: ['party'],
        order: { id: 'DESC' },
      });

      return {
        success: true,
        message: 'Fetched successfully',
        data: response,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        'Failed to fetch documents by party',
      );
    }
  }

  // ✅ GET ONE DOCUMENT
  async findOne(id: string) {
    try {
      const doc = await this.documentRepo.findOne({
        where: { id },
        relations: ['party'],
      });

      if (!doc) {
        throw new NotFoundException(`Document with ID ${id} not found`);
      }

      return {
        success: true,
        message: 'Fetched successfully',
        data: doc,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;

      throw new InternalServerErrorException('Failed to fetch document');
    }
  }

  // ✅ UPDATE DOCUMENT (WITH FILE SUPPORT)
  async update(
    id: string,
    updateDocumentDto: UpdateDocumentDto,
    file?: Express.Multer.File,
  ) {
    try {
      const doc = await this.documentRepo.findOne({
        where: { id },
      });

      if (!doc) {
        throw new NotFoundException(`Document with ID ${id} not found`);
      }

     

      const updated = Object.assign(doc, updateDocumentDto);
      const response = await this.documentRepo.save(updated);

      return {
        success: true,
        message: 'Updated successfully',
        data: response,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;

      throw new InternalServerErrorException('Failed to update document');
    }
  }

  // ❌ DELETE DOCUMENT
  async remove(id: string) {
    try {
      const doc = await this.documentRepo.findOne({
        where: { id },
      });

      if (!doc) {
        throw new NotFoundException(`Document with ID ${id} not found`);
      }

      await this.documentRepo.remove(doc);

      return {
        success: true,
        message: 'Deleted successfully',
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;

      throw new InternalServerErrorException('Failed to delete document');
    }
  }
}