import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.sevice';
import { BuyChocolateDto } from './dto/buy-chocolate.dto';


@Injectable()
export class ChocolateService {

  constructor(private prisma : PrismaService) {}

  async reset() {

    ['Toblerone', 'Snickers Pack', 'Ferrero'].map(async (name) => await this.prisma.chocolate.upsert({
      where : { name },
      update : { quantity : 10 },
      create : { name, price: 5, quantity: 10 }
    }));

    await this.prisma.user.upsert({
      where : { id : 1 },
      update : { cash : 200 },
      create : { id : 1, cash : 200 } 
    })

    return 'Reset completed'
  }


  async buy(buyChococolateDto) {

    const { name, amount } = buyChococolateDto;

    console.log(name);
    
    const chocolate = await this.prisma.chocolate.findFirst({ where : { name }});
    if(!chocolate)
      throw new Error('naam to sahi bhej')
    const noOfChocolates = Math.floor(amount/chocolate.price);

    if(noOfChocolates===0)
      throw new Error('insufficient amount')

    const change = amount-(noOfChocolates*chocolate.price);

    await this.prisma.chocolate.update({
      where : { name },
      data : { quantity : {
        decrement : noOfChocolates
      }}
    });

    await this.prisma.user.update({
      where : { id : 1 },
      data : { cash : { increment : change }}
    });

    return { message : 'successful', change }
  }


  async findAll() {
    const data = await this.prisma.chocolate.findMany();
    return data;
  }


  async restock(name : string) {

    await this.prisma.chocolate.update({
      where : { name },
      data : { quantity : 10}
    });

    return 'Restocked'
  }
}
