package ee.silves.kaardimang.service;

import ee.silves.kaardimang.entity.Game;
import ee.silves.kaardimang.entity.Player;
import ee.silves.kaardimang.model.*;
import ee.silves.kaardimang.repository.GameRepository;
import ee.silves.kaardimang.repository.PlayerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class GameService {

    @Autowired
    private GameRepository gameRepository;

    @Autowired
    private PlayerRepository playerRepository;

    private final Map<Long, GameSession> activeSessions = new ConcurrentHashMap<>();

    public StartRoundResponse startRound(Long playerId) {
        if (playerId == null) {
            throw new RuntimeException("Player ID is required");
        }

        if (!playerRepository.existsById(playerId)) {
            throw new RuntimeException("Player not found with ID: " + playerId);
        }

        Player player = playerRepository.findById(playerId)
                .orElseThrow(() -> new RuntimeException("Player not found with ID: " + playerId));

        GameSession session = activeSessions.get(playerId);

        if (session == null) {
            session = new GameSession(playerId);
            activeSessions.put(playerId, session);
        }

        if (session.getLivesRemaining() <= 0) {
            throw new RuntimeException("Game over. Please start a new game.");
        }

        Card baseCard = session.drawCard();
        session.setCurrentBaseCard(baseCard);
        session.setRoundStartTime(System.currentTimeMillis());

        return new StartRoundResponse(
                baseCard,
                session.getLivesRemaining(),
                session.getCorrectAnswers(),
                session.getRoundStartTime()
        );
    }

    public PlayerActionResponse processAction(Long playerId, PlayerAction action) {
        if (playerId == null) {
            throw new RuntimeException("Player ID is required");
        }
        if (action == null) {
            throw new RuntimeException("Action is required");
        }

        GameSession session = activeSessions.get(playerId);
        if (session == null) {
            throw new RuntimeException("No active game session. Please start a round first.");
        }

        if (session.isTimedOut()) {
            session.setLivesRemaining(session.getLivesRemaining() - 1);

            boolean gameOver = session.getLivesRemaining() <= 0;
            if (gameOver) {
                saveGameResult(playerId, session);
                activeSessions.remove(playerId);
            }

            return new PlayerActionResponse(
                    false,
                    null,
                    session.getCurrentBaseCard(),
                    session.getLivesRemaining(),
                    session.getCorrectAnswers(),
                    gameOver,
                    "TIME_OUT"
            );
        }

        Card resultCard = session.drawCard();
        Card baseCard = session.getCurrentBaseCard();

        boolean correct = checkAction(baseCard, resultCard, action);

        if (correct) {
            session.setCorrectAnswers(session.getCorrectAnswers() + 1);
        } else {
            session.setLivesRemaining(session.getLivesRemaining() - 1);
        }

        boolean gameOver = session.getLivesRemaining() <= 0;

        if (gameOver) {
            saveGameResult(playerId, session);
            activeSessions.remove(playerId);
        }

        return new PlayerActionResponse(
                correct,
                resultCard,
                baseCard,
                session.getLivesRemaining(),
                session.getCorrectAnswers(),
                gameOver,
                correct ? "Correct!" : "Incorrect!"
        );
    }

    private boolean checkAction(Card baseCard, Card resultCard, PlayerAction action) {
        int baseValue = baseCard.getValue();
        int resultValue = resultCard.getValue();

        return switch (action) {
            case HIGHER -> resultValue > baseValue;
            case LOWER -> resultValue < baseValue;
            case EQUAL -> resultValue == baseValue;
        };
    }

    private void saveGameResult(Long playerId, GameSession session) {
        Player player = playerRepository.findById(playerId).orElseThrow();

        Game game = new Game();
        game.setPlayer(player);
        game.setCorrectAnswers(session.getCorrectAnswers());
        game.setPlayedAt(new Date());

        long durationSeconds = (System.currentTimeMillis() - session.getGameStartTime().getTime()) / 1000;
        game.setDurationSeconds(durationSeconds);

        gameRepository.save(game);
    }

    public void resetGame(Long playerId) {
        activeSessions.remove(playerId);
    }

    public List<Game> getScoreboard(String sortBy) {
        if ("duration".equalsIgnoreCase(sortBy)) {
            return gameRepository.findAllByOrderByDurationSecondsAsc();
        } else {
            return gameRepository.findAllByOrderByCorrectAnswersDesc();
        }
    }

    public List<Game> getPlayerGames(Long playerId) {
        return gameRepository.findByPlayerIdOrderByPlayedAtDesc(playerId);
    }
}
