import { Test, TestingModule } from '@nestjs/testing';
import { PostsService } from './posts.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PostEntity } from './entities/post.entity'; 
import { Repository } from 'typeorm';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { User } from '../users/entities/user.entity';

// 1. Criamos um objeto que simula (mock) o Repository do TypeORM
// Ele terá funções falsas que podemos controlar nos testes.
const mockPostRepository = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOneBy: jest.fn(),
  remove: jest.fn(),
};

// 2. Criamos dados de exemplo (stubs) para usar nos testes
const mockUser = {
  id: 'user-uuid-1',
  username: 'testuser',
  email: 'test@user.com',
} as User;

const mockPost = {
  id: 101,
  title: 'Test Post',
  description: 'Test Description',
  author: mockUser,
  createdAt: new Date(),
  updatedAt: new Date(),
  comments: [],
} as PostEntity;

// --- Início da suíte de testes para o PostsService ---
describe('PostsService', () => {
  let service: PostsService;
  let repository: Repository<PostEntity>;

  // A função beforeEach roda antes de cada teste ('it' block)
  beforeEach(async () => {
    // 3. Criamos um módulo de teste, simulando o ambiente do NestJS
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostsService,
        {
          provide: getRepositoryToken(PostEntity), // <-- Usando PostEntity aqui
          useValue: mockPostRepository,           // Substituímos o repositório real pelo nosso mock
        },
      ],
    }).compile();

    // Pegamos as instâncias do serviço e do repositório mockado
    service = module.get<PostsService>(PostsService);
    repository = module.get<Repository<PostEntity>>(getRepositoryToken(PostEntity)); // <-- E aqui
  });

  // Limpa o estado dos mocks depois de cada teste
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // --- Testes para o método create ---
  describe('create', () => {
    it('should create a new post successfully', async () => {
      // Arrange (Organizar)
      const createPostDto = { title: 'New Post', description: 'New Description' };
      
      // Configuramos o comportamento esperado dos mocks
      jest.spyOn(repository, 'create').mockReturnValue(mockPost);
      jest.spyOn(repository, 'save').mockResolvedValue(mockPost);

      // Act (Agir)
      const result = await service.create(createPostDto, mockUser);

      // Assert (Verificar)
      expect(result).toEqual(mockPost);
      expect(repository.create).toHaveBeenCalledWith({
        ...createPostDto,
        author: mockUser,
      });
      expect(repository.save).toHaveBeenCalledWith(mockPost);
    });
  });

  // --- Testes para o método findOne ---
  describe('findOne', () => {
    it('should return a single post if found', async () => {
      jest.spyOn(repository, 'findOneBy').mockResolvedValue(mockPost);
      
      const result = await service.findOne(mockPost.id);

      expect(result).toEqual(mockPost);
      expect(repository.findOneBy).toHaveBeenCalledWith({ id: mockPost.id });
    });

    it('should throw NotFoundException if post is not found', async () => {
      jest.spyOn(repository, 'findOneBy').mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  // --- Testes para o método remove ---
  describe('remove', () => {
    it('should remove a post if the user is the owner', async () => {
      jest.spyOn(repository, 'findOneBy').mockResolvedValue(mockPost);
      // O mock do remove não precisa retornar nada, só queremos saber se foi chamado
      jest.spyOn(repository, 'remove').mockResolvedValue(mockPost);

      await service.remove(mockPost.id, mockUser);

      expect(repository.remove).toHaveBeenCalledWith(mockPost);
    });

    it('should throw ForbiddenException if the user is not the owner', async () => {
      const differentUser = { id: 'user-uuid-2' } as User;
      jest.spyOn(repository, 'findOneBy').mockResolvedValue(mockPost);

      await expect(service.remove(mockPost.id, differentUser)).rejects.toThrow(ForbiddenException);
      expect(repository.remove).not.toHaveBeenCalled(); // Garante que a remoção não foi chamada
    });
  });
});