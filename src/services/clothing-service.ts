import { ClothingRepository } from '../repositories/clothing-repository';

export class ClothingService {
    constructor(private clothingRepo: ClothingRepository) {}

    async getAllItems() {
        return this.clothingRepo.findAll();
    }

    async addItem(itemData: any) {
        return this.clothingRepo.create(itemData);
    }

    async updateItem(id: string, itemData: any) {
        return this.clothingRepo.update(id, itemData);
    }

    async removeItem(id: string) {
        return this.clothingRepo.delete(id);
    }
}