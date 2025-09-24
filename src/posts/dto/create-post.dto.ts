import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({
    description: 'O título do post',
    example: 'Minha Viagem Incrível para Recife',
  })
  @IsString({ message: 'O título deve ser uma string.' })
  @IsNotEmpty({ message: 'O título não pode estar vazio.' })
  @MinLength(5, { message: 'O título deve ter no mínimo 5 caracteres.' })
  title: string;

  @ApiProperty({
    description: 'O conteúdo principal do post',
    example: 'Hoje, 24 de setembro de 2025, visitei o Marco Zero...',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: 'A descrição deve ter no mínimo 10 caracteres.' })
  description: string;
}