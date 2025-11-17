package ee.silves.kaardimang.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Card {
    private String suit;
    private String rank;
    private int value;

    public String getDisplayName() {
        return rank + " of " + suit;
    }
}
