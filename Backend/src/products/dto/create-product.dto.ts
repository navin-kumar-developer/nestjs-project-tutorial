import { IsString, IsNumber, IsNotEmpty, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty({ message: 'Product name khali nahi ho sakta' })
  name: string;

  @IsNumber()
  @Min(0, { message: 'Price negative nahi ho sakta' })
  price: number;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsNumber()
  @Min(0, { message: 'Stock negative nahi ho sakta' })
  stock: number;
}