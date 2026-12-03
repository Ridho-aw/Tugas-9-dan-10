import { Controller, ForbiddenException, Get, NotFoundException, Param, Req, UseGuards, } from '@nestjs/common';
import type { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtAuthGuard } from '../auth/guard/auth.guard.js';
import { Roles } from '../decorators/role.decorator.js';
import { RolesGuard } from '../auth/guard/roles.guard.js'; 


@Controller('datasets')
@UseGuards(JwtAuthGuard)
export class DatasetsController {
    constructor(private readonly prisma: PrismaService) { }

    @Get('admin/all')
    @UseGuards(RolesGuard)
    @Roles('ADMIN')
    findAllAdmin() {
        return this.prisma.dataset.findMany();
    }
    @Get(':id')
    async findOne(
        @Param('id') id: string,
        @Req() req: Request & { user: { id: string; role: string } },
    ) {
        const dataset = await this.prisma.dataset.findUnique({ where: { id } });
        if (!dataset) {
            throw new NotFoundException(`Dataset dengan id ${id} tidak ditemukan`);
        }

        if (dataset.ownerId !== req.user.id && req.user.role !== 'ADMIN') {
            throw new ForbiddenException('Anda tidak memiliki akses ke dataset ini');
        }

        return dataset;
    }
}