package ee.silves.kaardimang.controller;

import ee.silves.kaardimang.entity.Game;
import ee.silves.kaardimang.model.PlayerActionRequest;
import ee.silves.kaardimang.model.PlayerActionResponse;
import ee.silves.kaardimang.model.StartRoundRequest;
import ee.silves.kaardimang.model.StartRoundResponse;
import ee.silves.kaardimang.service.GameService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class GameController {

    @Autowired
    private GameService gameService;

    @PostMapping("game/start-round")
    public ResponseEntity<StartRoundResponse> startRound(@RequestBody StartRoundRequest request) {
        StartRoundResponse response = gameService.startRound(request.getPlayerId());
        return ResponseEntity.ok(response);
    }

    @PostMapping("game/action")
    public ResponseEntity<PlayerActionResponse> processAction(@RequestBody PlayerActionRequest request) {
        PlayerActionResponse response = gameService.processAction(request.getPlayerId(), request.getAction());
        return ResponseEntity.ok(response);
    }

    @PostMapping("game/reset")
    public ResponseEntity<Void> resetGame(@RequestParam Long playerId) {
        gameService.resetGame(playerId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("scoreboard")
    public ResponseEntity<List<Game>> getScoreboard(@RequestParam(required = false) String sortBy) {
        List<Game> games = gameService.getScoreboard(sortBy);
        return ResponseEntity.ok(games);
    }

    @GetMapping("players/{playerId}/games")
    public ResponseEntity<List<Game>> getPlayerGames(@PathVariable Long playerId) {
        List<Game> games = gameService.getPlayerGames(playerId);
        return ResponseEntity.ok(games);
    }
}
