import { CategoryRepository } from '../repositories/category-repository.ts';

export class CategoryService {
  constructor(private categoryRepo: CategoryRepository) {}

  async getAllCategories() {
    return this.categoryRepo.findAll();
  }
}
