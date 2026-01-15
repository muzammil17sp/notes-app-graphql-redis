import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import crypto from "crypto";
import redis from "./redis.js";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { typeDefs } from "./schema/index.js";
import { resolvers } from "./resolver/index.js";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
dotenv.config();
connectDB();

const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true, 
  })
);

app.use(cookieParser());
app.use(express.json());

const server = new ApolloServer({
  typeDefs,
  resolvers,
});
await server.start();

app.use(
  "/graphql",
  expressMiddleware(server, {
    context: async ({ req, res }) => {
      let user = null;
      const token = req.cookies.sessionId;
      if (token) {
        const session = await redis.get(`sessionId:${token}`);
        if (session) {
          user = JSON.parse(session);
        }
      }

      return { req, res, user };
    },
  })
);


app.listen(3001, () => {
  console.log("server is running on 3001");
});
