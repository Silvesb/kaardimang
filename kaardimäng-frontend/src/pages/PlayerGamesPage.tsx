import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Game } from "../models/Game";

function PlayerGamesPage() {
    const [games, setGames] = useState<Game[]>([]);
    const { playerId } = useParams();

    useEffect(() => {
        if (playerId) {
            fetch(`http://localhost:8080/players/${playerId}/games`)
            .then((res) => res.json())
            .then((data) => setGames(data));
        }
    }, [playerId]);

    function formatDuration(seconds: number): string {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}m ${secs}s`;
    }

    function formatDate(dateString: string): string {
        return new Date(dateString).toLocaleString();
    }

    const playerName = games.length > 0 ? games[0].player.name : "";

    return (
        <div>
            <h2>Games for {playerName}</h2>

            <Link to="/scoreboard">
                <button>Back to Scoreboard</button>
            </Link>

            <table style={{margin: "2rem auto", borderCollapse: "collapse"}}>
                <thead>
                    <tr>
                        <th style={{padding: "0.5rem", border: "1px solid"}}>Correct Answers</th>
                        <th style={{padding: "0.5rem", border: "1px solid"}}>Duration</th>
                        <th style={{padding: "0.5rem", border: "1px solid"}}>Played At</th>
                    </tr>
                </thead>
                <tbody>
                    {games.map((game) => (
                        <tr key={game.id}>
                            <td style={{padding: "0.5rem", border: "1px solid"}}>{game.correctAnswers}</td>
                            <td style={{padding: "0.5rem", border: "1px solid"}}>{formatDuration(game.durationSeconds)}</td>
                            <td style={{padding: "0.5rem", border: "1px solid"}}>{formatDate(game.playedAt)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {games.length === 0 && <p>No games found for this player</p>}
        </div>
    );
}

export default PlayerGamesPage;
