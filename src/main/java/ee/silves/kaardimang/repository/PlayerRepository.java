package ee.silves.kaardimang.repository;

import ee.silves.kaardimang.entity.Player;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PlayerRepository extends JpaRepository<Player, Long> {
    List<Player> findAllByOrderByIdAsc();
    Optional<Player> findByName(String name);
}
