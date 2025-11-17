import type { Player } from "./Player";

export interface Game {
    id?: number;
    player: Player;
    correctAnswers: number;
    playedAt: string;
    durationSeconds: number;
}
