package ee.silves.kaardimang.model;

import lombok.Data;

@Data
public class PlayerActionRequest {
    private Long playerId;
    private PlayerAction action;
}
