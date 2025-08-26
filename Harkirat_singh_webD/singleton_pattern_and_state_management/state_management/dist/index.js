"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = require("./logger");
const store_1 = require("./store");
const gameManager = store_1.GameManager.getInstance();
(0, logger_1.startLogger)();
setInterval(() => {
    gameManager.addGame(Math.random().toString());
}, 2000);
