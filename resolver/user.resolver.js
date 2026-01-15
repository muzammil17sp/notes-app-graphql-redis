import redis from "../redis.js";
import { signup, login, logout } from "../services/user.service.js";

export const userResolvers = {
  Query: {
    me: async (_, __, { req }) => {
      const token = req.cookies.sessionId;
      if (!token) throw new Error("Not logged in");
      const session = await redis.get(`sessionId:${token}`);
      if (!session) throw new Error("Session expired");
      return JSON.parse(session); // return user info
    },
  },

  Mutation: {
    login: async (_, { email, password }, { res }) => {
      const user = await login(email, password, res);
      return user;
    },
    signup: async (_, { email, password, name }) => {
      const user = await signup(email, password, name);
      return user;
    },

     logout: async (_, __, { req, res }) => {
      const user = await logout(req, res);
      return user;
    },

  },
};
