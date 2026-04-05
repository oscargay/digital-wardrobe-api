import { Request, Response } from 'express';
import { ImageService } from '../services/image-service.ts';

export class ImageController {
    constructor(private imageService: ImageService) {}

    getSignature = (req: Request, res: Response) => {
        try {
            const data = this.imageService.generateSignature();
            res.json(data);
        } catch (error) {
            res.status(500).json({ error: 'Failed to generate signature' });
        }
    };
}