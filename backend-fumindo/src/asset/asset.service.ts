import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Asset } from './asset.entity';

@Injectable()
export class AssetService {
  constructor(
    @InjectRepository(Asset)
    private assetRepository: Repository<Asset>,
  ) {}

  findAll(): Promise<Asset[]> {
    return this.assetRepository.find({ order: { asset_id: 'ASC' } });
  }

  findOne(id: number): Promise<Asset | null> {
    return this.assetRepository.findOneBy({ asset_id: id });
  }

  create(asset: Partial<Asset>): Promise<Asset> {
    return this.assetRepository.save(asset);
  }

  // PERBAIKAN: Kembalikan objek Asset yang baru saja di-update
  async update(id: number, assetData: Partial<Asset>): Promise<Asset> {
    await this.assetRepository.update(id, assetData);
    const updatedAsset = await this.findOne(id);
    if (!updatedAsset) {
      throw new NotFoundException(`Asset dengan ID ${id} tidak ditemukan`);
    }
    return updatedAsset;
  }

  // PERBAIKAN: Kembalikan pesan/status setelah menghapus
  async remove(id: number): Promise<{ message: string }> {
    const result = await this.assetRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Asset dengan ID ${id} tidak ditemukan`);
    }
    return { message: `Asset dengan ID ${id} berhasil dihapus` };
  }
}