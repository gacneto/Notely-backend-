import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, HttpStatus, HttpCode, ParseIntPipe } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';


@ApiTags('Posts')
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @UseGuards(JwtAuthGuard) // Protege a rota, exigindo um token JWT válido
  @ApiBearerAuth() // Informa ao Swagger que esta rota precisa de um token
  @ApiOperation({ summary: 'Cria um novo post' })
  @ApiResponse({ status: 201, description: 'O post foi criado com sucesso.' })
  @ApiResponse({ status: 401, description: 'Não autorizado.' })
  @Post()
  create(@Body() createPostDto: CreatePostDto, @Request() req) {
    // O objeto 'user' é adicionado à requisição pelo JwtAuthGuard
    return this.postsService.create(createPostDto, req.user);
  }

  @ApiOperation({ summary: 'Lista todos os posts' })
  @ApiResponse({ status: 200, description: 'Lista de posts retornada com sucesso.' })
  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @ApiOperation({ summary: 'Busca um post pelo ID' })
  @ApiResponse({ status: 200, description: 'Post encontrado.' })
  @ApiResponse({ status: 404, description: 'Post não encontrado.' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualiza um post existente' })
  @ApiResponse({ status: 200, description: 'Post atualizado com sucesso.' })
  @ApiResponse({ status: 403, description: 'Acesso negado.' })
  @ApiResponse({ status: 404, description: 'Post não encontrado.' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePostDto: UpdatePostDto,
    @Request() req,
  ) {
    return this.postsService.update(id, updatePostDto, req.user);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Deleta um post' })
  @ApiResponse({ status: 204, description: 'Post deletado com sucesso.' })
  @ApiResponse({ status: 403, description: 'Acesso negado.' })
  @ApiResponse({ status: 404, description: 'Post não encontrado.' })
  @HttpCode(HttpStatus.NO_CONTENT) // Define o código de status HTTP para 204
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.postsService.remove(id, req.user);
  }
}
