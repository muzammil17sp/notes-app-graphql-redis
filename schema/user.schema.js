export const userTypeDefs = `#graphql
    type User {
        name: String
        email: String
        password: String
        id: ID
    }

    type Query {
        me: User
    }

    type Mutation {
        login(email:String!, password:String!): User
        signup(email:String!, password:String!, name: String!): User
        logout: String
    }
`;

