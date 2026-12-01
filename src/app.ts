import "reflect-metadata";
import express from "express";
import "./lib/db/mongoose";
import cors from "cors";
import { globalErrorHandler } from "./lib/error/error.handler";
import { router } from "./router";
// import { generateCorrelationId } from "./pkg/correlation/correlationId.js";
import cookieParser from "cookie-parser";

export function createApp() {
  const app = express();
  app.use(
    cors({
      origin: "*",
    }),
  );
  app.use("/uploads", express.static("uploads"));
  app.use(express.json());
  app.use(cookieParser());
  app.post("/", (req, res, next) => {
    console.log(req.body);
    res.send("ok");
  });

  // app.use( generateCorrelationId );

  app.use("/api", router);

  app.use(globalErrorHandler);

  return app;
}
