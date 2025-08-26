import express, { Express, Request, Response } from "express";

const app: Express = express();
const port: Number = 3000;

app.get("/", (req: Request, res: Response) => {
  res.status(200).send({
    message: "You are on default route",
  });
});

app.listen(port, () => {
  console.log(`Successfully start the server on port no: `, port);
});
