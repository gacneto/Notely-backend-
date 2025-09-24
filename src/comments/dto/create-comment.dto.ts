import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({
    description: 'O conteúdo do comentário',
    example: 'Que post incrível, parabéns pelo conteúdo!',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3, { message: 'O comentário deve ter no mínimo 3 caracteres.' })
  content: string;
}