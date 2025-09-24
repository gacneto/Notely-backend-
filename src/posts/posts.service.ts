import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PostEntity } from './entities/post.entity';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(PostEntity)
    private postRepository: Repository<PostEntity>
  ){}

  async create(createPostDto: CreatePostDto, user: User): Promise<PostEntity> {
    const newPost = this.postRepository.create({
      ...createPostDto,
      author: user,
    });
    return this.postRepository.save(newPost);
  }

  async findAll(): Promise<PostEntity[]> {
    return this.postRepository.find({
      order:{
        createdAt: 'DESC' // Ordena os posts do mais novo para o mais antigo
      }
    });
  }

  async findOne(id: number): Promise<PostEntity> {
    const post = await this.postRepository.findOneBy({id}); 
    if(!post){
      throw new NotFoundException(`Post com ID "${id}" não encontrado.`);
    }
    return post;
  }

  async update(id: number, updatePostDto: UpdatePostDto, user: User): Promise<PostEntity>{
    const post = await this.postRepository.findOneBy({id});

    if(post?.author.id !== user.id){ // verifica se a propriedade do post pertence àquele usuario
      throw new ForbiddenException('Você não tem permissão para editar este post.'); 
    }

    Object.assign(post, updatePostDto); // pega todas as propriedades do objeto updatePostDto para dentro do post, sobrescrevendo os dados

    return this.postRepository.save(post);
  }
    
  

  async remove(id: number, user: User): Promise<void> {
    const post = await this.postRepository.findOneBy({id});

    if(post?.author.id !== user.id){
      throw new ForbiddenException('Você não tem permissão para deletar este post.');
    }

    await this.postRepository.remove(post);
  }
}
