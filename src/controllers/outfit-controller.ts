import { Request, Response } from 'express';
import { OutfitService } from '../services/outfit-service.ts';

export class OutfitController {
    constructor(private outfitService: OutfitService) { }

    create = async (req: Request, res: Response) => {
        try {
            const { name, itemIds, notes } = req.body;
            const outfit = await this.outfitService.createOutfit(name, itemIds, notes);
            res.status(201).json(outfit);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    };

    getAll = async (req: Request, res: Response) => {
        try {
            const outfits = await this.outfitService.getAllOutfits();
            res.json(outfits);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch outfits' });
        }
    };

    delete = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const outfitId = Array.isArray(id) ? id[0] : id;
            await this.outfitService.removeOutfit(outfitId);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ error: 'Delete failed' });
        }
    };
}