package ee.silves.kaardimang.controller;

import ee.silves.kaardimang.entity.Player;
import ee.silves.kaardimang.service.PlayerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class PlayerController {

    @Autowired
    private PlayerService playerService;

    @GetMapping("players")
    public ResponseEntity<List<Player>> getAllPlayers() {
        return ResponseEntity.ok(playerService.getAllPlayers());
    }

    @GetMapping("players/{id}")
    public ResponseEntity<Player> getPlayer(@PathVariable Long id) {
        return ResponseEntity.ok(playerService.getPlayerById(id));
    }

    @PostMapping("players")
    public ResponseEntity<Player> registerPlayer(@RequestBody Map<String, String> request) {
        String name = request.get("name");
        Player player = playerService.registerPlayer(name);
        return ResponseEntity.status(201).body(player);
    }
}
