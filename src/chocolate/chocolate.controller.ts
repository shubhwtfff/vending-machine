import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { ChocolateService } from './chocolate.service';
import { UpdateChocolateDto } from './dto/update-chocolate.dto';
import { BuyChocolateDto } from './dto/buy-chocolate.dto';

@Controller('chocolate')
export class ChocolateController {
  constructor(private readonly chocolateService: ChocolateService) {}

  @Post('/reset')
  reset() {
    return this.chocolateService.reset();
  }

  @Patch('/buy')
  create(@Body() buyChococolateDto : BuyChocolateDto) {
    return this.chocolateService.buy(buyChococolateDto);
  }

  @Get()
  findAll() {
    return this.chocolateService.findAll();
  }

  @Patch('/restock')
  restock(@Body() name : string) {
    return this.chocolateService.restock(name)
  }
}
