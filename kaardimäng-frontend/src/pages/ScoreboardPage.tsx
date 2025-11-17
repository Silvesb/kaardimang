import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Game } from "../models/Game";

function ScoreboardPage() {
    const [games, setGames] = useState<Game[]>([]);
    const [sortBy, setSortBy] = useState("correctAnswers");

    useEffect(() => {
        fetchScoreboard();
    }, [sortBy]);

    function fetchScoreboard() {
        fetch(`http://localhost:8080/scoreboard?sortBy=${sortBy}`)
        .then((res) => res.json())
        .then((data) => setGames(data));
    }

    function formatDuration(seconds: number): string {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}m ${secs}s`;
    }

    function formatDate(dateString: string): string {
        return new Date(dateString).toLocaleString();
    }

    return (
        <div>
            <h2>Scoreboard</h2>

            <div>
                <label>Sort by: </label>
                <button
                    onClick={() => setSortBy("correctAnswers")}
                    disabled={sortBy === "correctAnswers"}
                >
                    Correct Answers
                </button>
                <button
                    onClick={() => setSortBy("duration")}
                    disabled={sortBy === "duration"}
                >
                    Duration
                </button>
            </div>

            <table style={{margin: "2rem auto", borderCollapse: "collapse"}}>
                <thead>
                    <tr>
                        <th style={{padding: "0.5rem", border: "1px solid"}}>Player</th>
                        <th style={{padding: "0.5rem", border: "1px solid"}}>Correct Answers</th>
                        <th style={{padding: "0.5rem", border: "1px solid"}}>Duration</th>
                        <th style={{padding: "0.5rem", border: "1px solid"}}>Played At</th>
                        <th style={{padding: "0.5rem", border: "1px solid"}}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {games.map((game) => (
                        <tr key={game.id}>
                            <td style={{padding: "0.5rem", border: "1px solid"}}>{game.player.name}</td>
                            <td style={{padding: "0.5rem", border: "1px solid"}}>{game.correctAnswers}</td>
                            <td style={{padding: "0.5rem", border: "1px solid"}}>{formatDuration(game.durationSeconds)}</td>
                            <td style={{padding: "0.5rem", border: "1px solid"}}>{formatDate(game.playedAt)}</td>
                            <td style={{padding: "0.5rem", border: "1px solid"}}>
                                <Link to={`/players/${game.player.id}/games`}>
                                    <button>View All Games</button>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {games.length === 0 && <p>No games played yet</p>}
        </div>
    );
}

export default ScoreboardPage;
