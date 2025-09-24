// src/posts/posts.controller.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { User } from '../users/entities/user.entity';
import { PostEntity } from './entities/post.entity';

// 1. MOCK DO SERVICE
// Criamos um objeto falso que simula o PostsService.
// Usamos jest.fn() para poder "espionar" essas funções e verificar se foram chamadas.
const mockPostsService = {
  findAll: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

// 2. MOCK DO USUÁRIO
// Este é o usuário que nosso guard falso irá "injetar" na requisição.
const mockUser = {
  id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', // ID como string (UUID)
  username: 'testuser',
  email: 'test@user.com',
  password: 'hashedpassword123',
  posts: [],
  comments: [],
} as User

// 3. MOCK DO GUARD
// Criamos um guard falso que sempre permite o acesso e anexa o mockUser.
// Isso nos permite testar a lógica do controller sem depender do módulo de autenticação.
const mockJwtAuthGuard = {
  canActivate: jest.fn((context) => {
    const req = context.switchToHttp().getRequest();
    req.user = mockUser; // Injetamos o usuário falso
    return true; // Sempre autoriza a requisição
  }),
};

// --- Início da suíte de testes para o PostsController ---
describe('PostsController', () => {
  let app: INestApplication;
  let service: PostsService; // Esta será a instância do nosso mock

  beforeEach(async () => {
    // 4. CRIAÇÃO DO MÓDULO DE TESTE
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PostsController],
      providers: [
        {
          provide: PostsService,
          useValue: mockPostsService, // Usamos o mock no lugar do serviço real
        },
      ],
    })
    .overrideGuard(JwtAuthGuard) // Sobrescrevemos o guard de autenticação
    .useValue(mockJwtAuthGuard)  // pelo nosso guard falso
    .compile();

    // 5. CRIAÇÃO DA APLICAÇÃO DE TESTE
    app = module.createNestApplication();
    
    // É uma boa prática adicionar o ValidationPipe também nos testes
    // para garantir que os DTOs estão sendo validados corretamente.
    app.useGlobalPipes(new ValidationPipe());

    await app.init();

    // Recuperamos a instância do nosso mock para poder configurá-lo nos testes
    service = module.get<PostsService>(PostsService);
  });

  // Limpa tudo após cada teste
  afterEach(async () => {
    jest.clearAllMocks();
    await app.close();
  });

  it('should be defined', () => {
    const controller = app.get<PostsController>(PostsController);
    expect(controller).toBeDefined();
  });

  // --- Teste para a rota GET /posts (pública) ---
  describe('GET /posts', () => {
    it('should return an array of posts', async () => {
      // Arrange
      const mockPostResult: PostEntity[] = [{
        id: 101,
        title: 'Test Post from Controller',
        description: 'Content',
        author: mockUser,
        createdAt: new Date(),
        updatedAt: new Date(),
        comments: [],
      }];
      
      // Quando o método findAll do service for chamado, ele deve retornar nosso mock
      jest.spyOn(service, 'findAll').mockResolvedValue(mockPostResult);

      // Act & Assert
      await request(app.getHttpServer())
        .get('/posts')
        .expect(200) // Esperamos o status HTTP 200 (OK)
        .then((response) => {
          // O corpo da resposta deve ser o array de posts no formato JSON
          // As datas são convertidas para string no formato ISO, então ajustamos o 'expect'
          expect(response.body).toEqual(
            JSON.parse(JSON.stringify(mockPostResult)),
          );
        });
    });
  });

  // --- Teste para a rota POST /posts (protegida) ---
  describe('POST /posts', () => {
    it('should create a new post and return it', async () => {
      // Arrange
      const createPostDto = { title: 'New Post', description: 'A great description' };
      const createdPost: PostEntity = {
        id: 102,
        ...createPostDto,
        author: mockUser,
        createdAt: new Date(),
        updatedAt: new Date(),
        comments: [],
      };
      
      // Quando o método 'create' for chamado, ele deve retornar nosso post recém-criado
      jest.spyOn(service, 'create').mockResolvedValue(createdPost);

      // Act & Assert
      await request(app.getHttpServer())
        .post('/posts')
        .send(createPostDto) // Enviamos o DTO no corpo da requisição
        .expect(201) // Esperamos o status HTTP 201 (Created)
        .then((response) => {
          // Verificamos se a resposta é o objeto que esperamos
          expect(response.body).toEqual(JSON.parse(JSON.stringify(createdPost)));
        });

      // Verificamos se o controller chamou o service com os argumentos corretos
      // O mockUser é injetado pelo nosso mockJwtAuthGuard
      expect(service.create).toHaveBeenCalledWith(createPostDto, mockUser);
    });
  });
});