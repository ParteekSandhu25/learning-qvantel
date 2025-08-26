interface Game {
  id: string;
  whitePlayerName: string;
  blackPlayerName: string;
  moves: string[];
}

export class GameManager {
  private static instance: GameManager;
  games: Game[] = [];

  private constructor() {
    this.games = [];
  }

  static getInstance() {
    if (this.instance) {
      return this.instance;
    }
    GameManager.instance = new GameManager();
    return GameManager.instance;
  }

  addMove(gameId: string, move: string) {
    console.log("Adding move: " + move + " to game: " + gameId);
    const game = this.games.find((game) => game.id == gameId);
    game?.moves.push(move);
  }

  addGame(gameId: string) {
    const game: Game = {
      id: gameId,
      whitePlayerName: "Alice",
      blackPlayerName: "Bob",
      moves: [],
    };

    this.games.push(game);
  }
}
