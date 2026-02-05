import express, { Application } from "express";
import indexRouter from "./routes";

const server: Application = express();

server.use(indexRouter)
server.use(express.json());

export default server;
