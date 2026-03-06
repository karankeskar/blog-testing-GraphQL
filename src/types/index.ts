export interface Author{
    id:string;
    name:string;
    email:string;
}

export interface Post{
    id:string;
    title:string;
    body:string;
    published:boolean;
    authorId:string;
}

export interface Comment{
    id:string;
    text:string;
    postId:string;
    authorId:string;
}