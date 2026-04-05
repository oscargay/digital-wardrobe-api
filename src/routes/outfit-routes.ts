import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { OutfitRepository } from '../repositories/outfit-repository.ts';
import { OutfitService } from '../services/outfit-service.ts';
import { OutfitController } from '../controllers/outfit-controller.ts';

export function getOutfitRoutes(prisma: PrismaClient) {
    const router = Router();

    const repository = new OutfitRepository(prisma);
    const service = new OutfitService(repository);
    const controller = new OutfitController(service);

    router.post('/', controller.create);
    router.get('/', controller.getAll);
    router.delete('/:id', controller.delete);

    return router;
}
