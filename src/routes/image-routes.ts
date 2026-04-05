import { Router } from 'express';
import { ImageService } from '../services/image-service.ts';
import { ImageController } from '../controllers/image-controller.ts';

export function getImageRoutes() {
    const router = Router();

    const service = new ImageService();
    const controller = new ImageController(service);

    router.get('/signature', controller.getSignature);

    return router;
}