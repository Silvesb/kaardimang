import { useNavigate } from "react-router-dom";
import type { Card } from "../models/Card";
import { useState, useEffect } from "react"

function GamePage() {
    const [baseCard, setBaseCard] = useState<Card | null>(null);
    const [resultCard, setResultCard] = useState<Card | null>(null);
    const [lives, setLives] = useState(3);
    const [correctAnswers, setCorrectAnswers] = useState(0);
    const [message, setMessage] = useState("");
    const [countdown, setCountdown] = useState(10);
    const [gameOver, setGameOver] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [roundStartTime, setRoundStartTime] = useState(0);
    const navigate = useNavigate();

    const playerId = localStorage.getItem("playerId");

    useEffect(() => {
        if (!playerId) {
            navigate("/");
            return;
        }
        startRound();
    }, []);

    useEffect(() => {
        if (roundStartTime === 0 || gameOver) return;

        const timer = setInterval(() => {
            const elapsed = Math.floor((Date.now() - roundStartTime) / 1000);
            const remaining = Math.max(0, 10 - elapsed);
            setCountdown(remaining);

            if (remaining === 0) {
                handleTimeout();
            }
        }, 100);

        return () => clearInterval(timer);
    }, [roundStartTime, gameOver]);

    function startRound() {
        setErrorMessage("");
        setMessage("");
        setResultCard(null);

        fetch("http://localhost:8080/game/start-round", {
            method: "POST",
            body: JSON.stringify({ playerId: Number(playerId) }),
            headers: {
                "Content-Type": "application/json",
            },
        })
        .then((res) => {
            if (!res.ok) {
                return res.json().then(error => {
                    throw new Error(error.message || "Failed to start round");
                });
            }
            return res.json();
        })
        .then((data) => {
            setBaseCard(data.baseCard);
            setLives(data.livesRemaining);
            setCorrectAnswers(data.correctAnswers);
            setRoundStartTime(data.roundStartTime);
            setCountdown(10);
        })
        .catch((error) => {
            setErrorMessage(error.message);
        });
    }

    function handleTimeout() {
        fetch("http://localhost:8080/game/action", {
            method: "POST",
            body: JSON.stringify({
                playerId: Number(playerId),
                action: "HIGHER"
            }),
            headers: {
                "Content-Type": "application/json",
            },
        })
        .then((res) => res.json())
        .then((data) => {
            if (data.message === "TIME_OUT") {
                setMessage("Time's up!");
                setLives(data.livesRemaining);
                setGameOver(data.gameOver);

                if (!data.gameOver) {
                    setTimeout(() => startRound(), 2000);
                }
            }
        });
    }

    function makeGuess(action: string) {
        setErrorMessage("");

        fetch("http://localhost:8080/game/action", {
            method: "POST",
            body: JSON.stringify({
                playerId: Number(playerId),
                action: action
            }),
            headers: {
                "Content-Type": "application/json",
            },
        })
        .then((res) => {
            if (!res.ok) {
                return res.json().then(error => {
                    throw new Error(error.message || "Action failed");
                });
            }
            return res.json();
        })
        .then((data) => {
            setResultCard(data.resultCard);
            setLives(data.livesRemaining);
            setCorrectAnswers(data.correctAnswers);
            setMessage(data.message);
            setGameOver(data.gameOver);

            if (!data.gameOver) {
                setTimeout(() => {
                    setBaseCard(data.resultCard);
                    startRound();
                }, 2000);
            }
        })
        .catch((error) => {
            setErrorMessage(error.message);
        });
    }

    function resetGame() {
        fetch(`http://localhost:8080/game/reset?playerId=${playerId}`, {
            method: "POST",
        })
        .then(() => {
            setGameOver(false);
            setLives(3);
            setCorrectAnswers(0);
            startRound();
        });
    }

    if (!playerId) {
        return <div>Please register first</div>;
    }

    return (
        <div>
            <h2>Playing as: {localStorage.getItem("playerName")}</h2>

            <div>
                <p>Lives: {lives} | Correct Answers: {correctAnswers} | Time: {countdown}s</p>
            </div>

            {errorMessage && <div style={{color: "red"}}>{errorMessage}</div>}

            {gameOver ? (
                <div>
                    <h2>Game Over!</h2>
                    <p>Final Score: {correctAnswers} correct answers</p>
                    <button onClick={resetGame}>Play Again</button>
                    <button onClick={() => navigate("/scoreboard")}>View Scoreboard</button>
                </div>
            ) : (
                <div>
                    {baseCard && (
                        <div>
                            <h3>Current Card</h3>
                            <div style={{fontSize: "2em"}}>
                                {baseCard.rank} of {baseCard.suit}
                            </div>
                            <p>Value: {baseCard.value}</p>
                        </div>
                    )}

                    {resultCard && (
                        <div>
                            <h3>Result Card</h3>
                            <div style={{fontSize: "2em"}}>
                                {resultCard.rank} of {resultCard.suit}
                            </div>
                            <p>Value: {resultCard.value}</p>
                        </div>
                    )}

                    {message && <div><strong>{message}</strong></div>}

                    <div style={{marginTop: "1rem"}}>
                        <button onClick={() => makeGuess("HIGHER")} disabled={countdown === 0}>HIGHER</button>
                        <button onClick={() => makeGuess("EQUAL")} disabled={countdown === 0}>EQUAL</button>
                        <button onClick={() => makeGuess("LOWER")} disabled={countdown === 0}>LOWER</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default GamePage;
