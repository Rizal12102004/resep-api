import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RecipeDocument = HydratedDocument<Recipe>;

@Schema({ collection: 'recipes', timestamps: true })
export class Recipe {
  @Prop({ required: true, minlength: 3 })
  name: string;

  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true, min: 1 })
  duration: number;

  @Prop({ required: true, min: 1 })
  servings: number;

  @Prop({ required: true })
  category: string;

  @Prop({ required: false })
  instructions?: string;

  @Prop({ default: true })
  isPublished: boolean;
}

export const RecipeSchema = SchemaFactory.createForClass(Recipe);