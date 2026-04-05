import { Request, Response } from 'express';
import { ClothingService } from '../services/clothing-service.ts';

export class ClothingController {
    constructor(private clothingService: ClothingService) {}

    getAll = async (req: Request, res: Response) => {
        try {
            const items = await this.clothingService.getAllItems();
            res.json(items);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    };

    create = async (req: Request, res: Response) => {
        try {
            const newItem = await this.clothingService.addItem(req.body);
            res.status(201).json(newItem);
        } catch (error) {
            res.status(400).json({ error: 'Invalid Item Data' });
        }
    };

    update = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const clothingId = Array.isArray(id) ? id[0] : id;
            const updatedItem = await this.clothingService.updateItem(clothingId, req.body);
            res.json(updatedItem);
        } catch (error) {
            res.status(400).json({ error: 'Update failed' });
        }
    };

    delete = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const clothingId = Array.isArray(id) ? id[0] : id;
            await this.clothingService.removeItem(clothingId);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ error: 'Delete failed' });
        }
    };
}
