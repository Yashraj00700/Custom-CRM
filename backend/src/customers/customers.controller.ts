import { Controller, Get, Post, Body, Patch, Param, UseGuards } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';

@Controller('customers')
@UseGuards(AuthGuard('jwt'))
export class CustomersController {
    constructor(private readonly customersService: CustomersService) { }

    @Post()
    create(@Body() createCustomerDto: Prisma.CustomerCreateInput) {
        return this.customersService.create(createCustomerDto);
    }

    @Get()
    findAll() {
        return this.customersService.findAll();
    }

    @Patch(':id/stage')
    updateStage(@Param('id') id: string, @Body('stage') stage: string) {
        return this.customersService.updateStage(id, stage);
    }

    @Post('seed')
    seed() {
        return this.customersService.seedDefaults();
    }
}
