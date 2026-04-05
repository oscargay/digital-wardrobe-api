import { PrismaClient } from '@prisma/client';

export class ClothingRepository {
    constructor(private prisma: PrismaClient) {}

    async findAll() {
        return this.prisma.clothingItem.findMany({
            include: { category: true },
            orderBy: { createdAt: 'desc' }
        });
    }

    async create(data: any) {
        return this.prisma.clothingItem.create({ data });
    }

    async update(id: string, data: any) {
        return this.prisma.clothingItem.update({
            where: { id },
            data,
        });
    }

    async delete(id: string) {
        return this.prisma.clothingItem.delete({
            where: { id },
        });
    }
}
