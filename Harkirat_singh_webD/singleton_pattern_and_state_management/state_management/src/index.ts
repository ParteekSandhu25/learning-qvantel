import { startLogger } from "./logger";
import { GameManager } from "./store";

const gameManager = GameManager.getInstance();

startLogger();

setInterval(() => {
  gameManager.addGame(Math.random().toString());
}, 2000);
