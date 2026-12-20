import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Min,
  MinLength,
} from 'class-validator';

export class CreateRecipeDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^RCP-\d{3}$/, {
    message: 'code harus menggunakan format RCP-001 (tiga digit angka)',
  })
  code: string;

  @IsInt()
  @Min(1)
  duration: number;

  @IsInt()
  @Min(1)
  servings: number;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsOptional()
  @IsString()
  instructions?: string;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}