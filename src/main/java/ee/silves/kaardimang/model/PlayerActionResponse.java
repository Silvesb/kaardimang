package ee.silves.kaardimang.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PlayerActionResponse {
    private boolean correct;
    private Card resultCard;
    private Card baseCard;
    private int livesRemaining;
    private int correctAnswers;
    private boolean gameOver;
    private String message;
}
