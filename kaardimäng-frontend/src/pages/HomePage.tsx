import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Player } from "../models/Player";

function HomePage() {
    const [playerName, setPlayerName] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();

    function registerPlayer() {
        setErrorMessage("");

        if (!playerName.trim()) {
            setErrorMessage("Please enter a player name");
            return;
        }

        fetch("http://localhost:8080/players", {
            method: "POST",
            body: JSON.stringify({ name: playerName }),
            headers: {
                "Content-Type": "application/json",
            },
        })
        .then((res) => {
            if (!res.ok) {
                return res.json().then(error => {
                    throw new Error(error.message || "Registration failed");
                });
            }
            return res.json();
        })
        .then((player: Player) => {
            localStorage.setItem("playerId", String(player.id));
            localStorage.setItem("playerName", player.name);
            navigate("/game");
        })
        .catch((error) => {
            setErrorMessage(error.message);
        });
    }

    return (
        <div>
            <h2>Welcome to Hi-Lo Card Game</h2>
            <p>Register or enter your name to play</p>

            {errorMessage && <div style={{color: "red"}}>{errorMessage}</div>}

            <div>
                <label>Player Name: </label>
                <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && registerPlayer()}
                />
                <br />
                <button onClick={registerPlayer}>Start Playing</button>
            </div>

            <div style={{marginTop: "2rem"}}>
                <h3>How to Play</h3>
                <p>Guess if the next card is HIGHER, LOWER, or EQUAL to the current card</p>
                <p>Card values: 2-10 (face value), Jack/Queen/King/Ace = 10</p>
                <p>You have 3 lives and 10 seconds per round</p>
            </div>
        </div>
    );
}

export default HomePage;
