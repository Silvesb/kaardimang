package ee.silves.kaardimang.model;

import lombok.Data;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;

@Data
public class GameSession {
    private Long playerId;
    private List<Card> deck;
    private Card currentBaseCard;
    private int livesRemaining;
    private int correctAnswers;
    private long roundStartTime;
    private Date gameStartTime;

    public GameSession(Long playerId) {
        this.playerId = playerId;
        this.livesRemaining = 3;
        this.correctAnswers = 0;
        this.deck = createDeck();
        this.gameStartTime = new Date();
        shuffleDeck();
    }

    private List<Card> createDeck() {
        List<Card> newDeck = new ArrayList<>();
        String[] suits = {"Hearts", "Diamonds", "Clubs", "Spades"};
        String[] ranks = {"2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King", "Ace"};
        int[] values = {2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 10};

        for (String suit : suits) {
            for (int i = 0; i < ranks.length; i++) {
                newDeck.add(new Card(suit, ranks[i], values[i]));
            }
        }
        return newDeck;
    }

    public void shuffleDeck() {
        Collections.shuffle(deck);
    }

    public Card drawCard() {
        if (deck.isEmpty()) {
            deck = createDeck();
            shuffleDeck();
        }
        return deck.removeFirst();
    }

    public boolean isTimedOut() {
        return System.currentTimeMillis() - roundStartTime > 10000;
    }
}
