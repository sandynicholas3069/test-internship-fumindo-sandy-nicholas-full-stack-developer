import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe } from '@nestjs/common';
import { AssetService } from './asset.service';
import { Asset } from './asset.entity';

@Controller('asset')
export class AssetController {
  constructor(private readonly assetService: AssetService) {}

  @Get()
  findAll() {
    return this.assetService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.assetService.findOne(id);
  }

  @Post()
  create(@Body() asset: Partial<Asset>) {
    return this.assetService.create(asset);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() asset: Partial<Asset>) {
    return this.assetService.update(id, asset);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.assetService.remove(id);
  }
}