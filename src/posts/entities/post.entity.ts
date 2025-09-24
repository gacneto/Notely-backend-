import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../../users/entities/user.entity";
import { Comment } from "../../comments/entities/comment.entity";

@Entity('posts')
export class PostEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title:string;

    @Column({type: 'text'})
    description:string;

    @CreateDateColumn()
    createdAt:Date;

    @UpdateDateColumn()
    updatedAt:Date;

    @ManyToOne(() => User, (user) => user.posts, { eager: true }) // eager: true faz com que o autor seja carregado automaticamente em toda query de Post
    author: User;

    @OneToMany(() => Comment, (comment) => comment.post, {
    cascade: true, // Opcional: permite salvar comentários junto com o post
    onDelete: 'CASCADE', // toda vez que um post for deletado o db automaticamente vai deletar todos seus comentarios
    }) // um post pode ter varios comentarios
    comments: Comment[];
}
