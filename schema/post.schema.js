export const postTypeDefs = `#graphql
    type User {
        name: String
        _id: ID
    }
    type Post {
        title: String
        content: String
        createdAt: String
        updatedAt: String
        userId: User
         _id: ID
    }


    type Query {
        getPosts: [Post]
    }

    type Mutation {
        createPost(title:String!, content:String!): Post
        deletePost(id: ID): Post
        editPost(title:String!, content:String!, id: ID): Post
    }
`;
