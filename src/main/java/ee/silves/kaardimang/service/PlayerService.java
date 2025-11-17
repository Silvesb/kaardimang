package ee.silves.kaardimang.service;

import ee.silves.kaardimang.entity.Player;
import ee.silves.kaardimang.repository.PlayerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlayerService {

    @Autowired
    private PlayerRepository playerRepository;

    public List<Player> getAllPlayers() {
        return playerRepository.findAllByOrderByIdAsc();
    }

    public Player getPlayerById(Long id) {
        return playerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Player not found with ID: " + id));
    }

    public Player registerPlayer(String name) {
        if (name == null || name.trim().isEmpty()) {
            throw new RuntimeException("Player name cannot be empty");
        }

        if (playerRepository.findByName(name).isPresent()) {
            throw new RuntimeException("Player with name '" + name + "' already exists");
        }

        Player player = new Player();
        player.setName(name);
        return playerRepository.save(player);
    }
}
