"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startLogger = startLogger;
const store_1 = require("./store");
const gameManager = store_1.GameManager.getInstance();
function startLogger() {
    setInterval(() => {
        console.log(gameManager.games);
        console.log("---------------------------------------------------------------------------------------------");
    }, 2000);
}
