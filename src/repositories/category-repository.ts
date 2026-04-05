import { PrismaClient } from '@prisma/client';

export class CategoryRepository {
    constructor(private prisma: PrismaClient) {}

    async findAll() {
        return this.prisma.category.findMany({
            orderBy: { name: 'asc' }
        });
    }

    async findById(id: string) {
        return this.prisma.category.findUnique({ where: { id } });
    }
}