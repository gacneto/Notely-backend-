import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Comment } from './entities/comment.entity';
import { Repository } from 'typeorm';
import { PostsService } from '../posts/posts.service';
import { User } from '../users/entities/user.entity';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private commentRepository: Repository<Comment>,
    private postsService: PostsService,
  ){}

  async create(createCommentDto: CreateCommentDto, postId: number, user: User): Promise<Comment>{
    const post = await this.postsService.findOne(postId);

    const newComment = this.commentRepository.create({
      ...createCommentDto,
      post: post,
      author: user,
    });

    return this.commentRepository.save(newComment);
  }

  async findAllByPost(postId: number): Promise<Comment[]>{
    return this.commentRepository.find({
      where: {post: {id: postId}},
      order: {createdAt: 'DESC'} // Comentários do mais novo para o mais antigo
    });
  }

  async findOne(id: string): Promise<Comment> {
    const comment = await this.commentRepository.findOneBy({ id });
    if (!comment) {
      throw new NotFoundException(`Comentário com ID "${id}" não encontrado.`);
    }
    return comment;
  }

  async update(id: string, updateCommentDto: UpdateCommentDto, user: User): Promise<Comment>{
    const comment = await this.findOne(id);

    if(comment.author.id !== user.id){
      throw new ForbiddenException('Você não tem permissão para editar este comentário.');
    }

    Object.assign(comment, updateCommentDto);

    return this.commentRepository.save(comment);
  }

  async remove(id: string, user: User): Promise<void> {
    const comment = await this.findOne(id);

    if (comment.author.id !== user.id) {
      throw new ForbiddenException('Você não tem permissão para deletar este comentário.');
    }

    await this.commentRepository.remove(comment);
  }
}
