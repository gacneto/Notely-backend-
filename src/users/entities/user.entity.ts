import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { PostEntity } from "../../posts/entities/post.entity";
import { Comment } from "../../comments/entities/comment.entity";

@Entity('users')
@Unique(['email'])
export class User {
    @PrimaryGeneratedColumn('uuid') // gera um id para o usuario randomico, com letras e numeros
    id:string;

    @Column({unique:true}) // torna o username do usuario unico
    username:string;

    @Column({unique:true}) // torna o email do usuario unico
    email:string;

    @Column({select:false}) // impede que a password seja retornada em queries
    password:string;

    @OneToMany(() => PostEntity, (post) => post.author) // um usuario pode ter varios posts
    posts: PostEntity[]  // carrega lista de posts do usuario

    @OneToMany(() => Comment, (comment) => comment.author) // um usuario pode ter varios comentarios
    comments: Comment[] // carrega lista de comentarios do usuario
}
