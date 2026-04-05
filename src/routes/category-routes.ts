import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { CategoryRepository } from '../repositories/category-repository.ts';
import { CategoryService } from '../services/category-service.ts';
import { CategoryController } from '../controllers/category-controller.ts';

export function getCategoryRoutes(prisma: PrismaClient) {
  const router = Router();

  const repository = new CategoryRepository(prisma);
  const service = new CategoryService(repository);
  const controller = new CategoryController(service);

  router.get('/', controller.getAll);

  return router;
}