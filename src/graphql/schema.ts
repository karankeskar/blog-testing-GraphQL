export const typeDefs = `#graphql
type Author{
id:ID!
name:String!
email:String!
posts:[Post!]!
}

type Post{
id:ID!
title:String!
body:String!
published:Boolean!
author:Author!
}

type Query{
posts:[Post!]
post(id:ID!):Post
authors:[Author!]!
author(id:ID!):Author
}
`;