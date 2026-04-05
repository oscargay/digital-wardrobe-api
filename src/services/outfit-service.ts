import { OutfitRepository } from '../repositories/outfit-repository.ts';

export class OutfitService {
    constructor(private outfitRepo: OutfitRepository) { }

    async createOutfit(name: string, itemIds: string[], notes?: string) {
        if (itemIds.length === 0) {
            throw new Error("Cannot create an empty outfit");
        }
        return this.outfitRepo.create(name, itemIds, notes);
    }

    async getAllOutfits() {
        return this.outfitRepo.findAll();
    }

    async removeOutfit(id: string) {
        return this.outfitRepo.delete(id);
    }
}