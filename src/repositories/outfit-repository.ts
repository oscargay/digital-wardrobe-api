import { PrismaClient } from '@prisma/client';

export class OutfitRepository {
    constructor(private prisma: PrismaClient) { }

    async create(name: string, itemIds: string[], notes?: string) {
        return this.prisma.outfit.create({
            data: {
                name,
                notes,
                items: {
                    connect: itemIds.map(id => ({ id }))
                }
            },
            include: {
                items: {
                    include: { category: true }
                }
            }
        });
    }

    async findAll() {
        return this.prisma.outfit.findMany({
            include: {
                items: {
                    include: { category: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    async delete(id: string) {
        return this.prisma.outfit.delete({
            where: { id }
        });
    }
}