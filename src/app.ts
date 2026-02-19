import express from "express";
import routes from "./routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/admin", routes);


app.get("/health", (_req, res) => {
  res.json({ status: "dl", timestamp: new Date().toISOString() });
});


app.use(errorMiddleware);

export default app;
   