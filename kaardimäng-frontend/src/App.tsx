import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import GamePage from "./pages/GamePage";
import ScoreboardPage from "./pages/ScoreboardPage";
import PlayerGamesPage from "./pages/PlayerGamesPage";

function App() {
  return (
    <div>
      <nav>
        <div>
          <h2>Hi-Lo Card Game</h2>
        </div>
        <div>
          <Link to="/">
            <button>Home</button>
          </Link>
          <Link to="/game">
            <button>Play Game</button>
          </Link>
          <Link to="/scoreboard">
            <button>Scoreboard</button>
          </Link>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/game" element={<GamePage />} />
          <Route path="/scoreboard" element={<ScoreboardPage />} />
          <Route path="/players/:playerId/games" element={<PlayerGamesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
