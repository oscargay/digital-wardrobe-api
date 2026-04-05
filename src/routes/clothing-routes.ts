import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { ClothingRepository } from '../repositories/clothing-repository.ts';
import { ClothingService } from '../services/clothing-service.ts';
import { ClothingController } from '../controllers/clothing-controller.ts';

export function getClothingRoutes(prisma: PrismaClient) {
    const router = Router();

    const repository = new ClothingRepository(prisma);
    const service = new ClothingService(repository);
    const controller = new ClothingController(service);

    router.get('/', controller.getAll);
    router.post('/', controller.create);
    router.patch('/:id', controller.update);
    router.delete('/:id', controller.delete);

    return router;
}
