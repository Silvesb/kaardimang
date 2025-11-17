package ee.silves.kaardimang.model;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class GameSessionTest {

    @Test
    void testGameSessionInitialization() {
        GameSession session = new GameSession(1L);

        assertEquals(1L, session.getPlayerId());
        assertEquals(3, session.getLivesRemaining());
        assertEquals(0, session.getCorrectAnswers());
        assertNotNull(session.getDeck());
        assertEquals(52, session.getDeck().size());
        assertNotNull(session.getGameStartTime());
    }

    @Test
    void testDrawCard() {
        GameSession session = new GameSession(1L);

        Card card = session.drawCard();

        assertNotNull(card);
        assertNotNull(card.getSuit());
        assertNotNull(card.getRank());
        assertTrue(card.getValue() >= 2 && card.getValue() <= 10);
        assertEquals(51, session.getDeck().size());
    }

    @Test
    void testDrawCard_DeckRefills() {
        GameSession session = new GameSession(1L);

        for (int i = 0; i < 52; i++) {
            session.drawCard();
        }

        Card card = session.drawCard();
        assertNotNull(card);
        assertEquals(51, session.getDeck().size());
    }

    @Test
    void testIsTimedOut() throws InterruptedException {
        GameSession session = new GameSession(1L);
        session.setRoundStartTime(System.currentTimeMillis() - 11000);

        assertTrue(session.isTimedOut());
    }

    @Test
    void testIsNotTimedOut() {
        GameSession session = new GameSession(1L);
        session.setRoundStartTime(System.currentTimeMillis());

        assertFalse(session.isTimedOut());
    }
}
