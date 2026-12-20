import { ConflictException, Injectable } from '@nestjs/common';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { RecipesRepository } from './recipes.repository';

@Injectable()
export class RecipesService {
  constructor(private readonly recipesRepository: RecipesRepository) {}

  async create(createRecipeDto: CreateRecipeDto) {
    try {
      return await this.recipesRepository.create(createRecipeDto);
    } catch (error: any) {
      if (error?.code === 11000) {
        throw new ConflictException(
          `Kode resep "${createRecipeDto.code}" sudah digunakan.`,
        );
      }
      throw error;
    }
  }

  findAll() {
    return this.recipesRepository.findAll();
  }
}