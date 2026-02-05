import express, { Application } from "express";
import indexRouter from "./routes";

const server: Application = express();

server.use(express.json());
server.use(indexRouter)

export default server;
