# Hi-Lo Card Game

A web-based Hi-Lo card game implementation using Java Spring Boot and React.

## Requirements

- Java 21 or higher (JDK, not JRE)
- Node.js 18+ and npm
- Maven 3.6+

## Project Structure

```
kaardimang/
├── src/main/java/ee/silves/kaardimang/    # Backend Java code
│   ├── controller/                         # REST controllers
│   ├── service/                            # Business logic
│   ├── repository/                         # JPA repositories
│   ├── entity/                             # Database entities
│   ├── model/                              # DTOs and request/response models
│   └── exception/                          # Exception handling
├── src/test/java/                          # Unit tests
├── kaardimäng-frontend/                    # React frontend
│   ├── src/
│   │   ├── pages/                          # Page components
│   │   ├── models/                         # TypeScript interfaces
│   │   └── App.tsx                         # Main app component
│   └── package.json
└── pom.xml                                 # Maven configuration
```

## Setup Instructions

### Backend Setup

1. Ensure JAVA_HOME is set to your JDK installation:
   ```bash
   # Windows (Command Prompt)
   set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-25.0.0.36-hotspot

   # Linux/Mac
   export JAVA_HOME=/path/to/jdk
   ```

2. Build and run the backend:
   ```bash
   cd kaardimang
   ./mvnw clean install
   ./mvnw spring-boot:run
   ```

   The backend will start on http://localhost:8080

3. To run tests:
   ```bash
   ./mvnw test
   ```

### Frontend Setup

1. Install dependencies:
   ```bash
   cd kaardimäng-frontend
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will start on http://localhost:5173

## How to Play

1. Open http://localhost:5173 in your browser
2. Register a player name on the home page
3. Click "Start Playing" to begin the game
4. You'll see a base card and must guess if the next card will be:
   - **HIGHER**: Next card has a higher value
   - **LOWER**: Next card has a lower value
   - **EQUAL**: Next card has the same value

5. Card values:
   - 2-10: Face value
   - Jack, Queen, King, Ace: Value of 10

6. Game Rules:
   - You have **3 lives**
   - You have **10 seconds** per round to make a guess
   - If time runs out, you lose a life
   - If you guess incorrectly, you lose a life
   - Game ends when you run out of lives

7. After the game ends:
   - Your score is saved to the database
   - View the scoreboard to see all games
   - Sort by correct answers or duration
   - Click on a player name to see all their games

## API Endpoints

### Player Endpoints
- `GET /players` - Get all players
- `GET /players/{id}` - Get player by ID
- `POST /players` - Register new player
  ```json
  { "name": "PlayerName" }
  ```

### Game Endpoints
- `POST /game/start-round` - Start a new round
  ```json
  { "playerId": 1 }
  ```

- `POST /game/action` - Submit player action
  ```json
  { "playerId": 1, "action": "HIGHER" }
  ```
  Actions: HIGHER, LOWER, EQUAL

- `POST /game/reset?playerId={id}` - Reset game session

- `GET /scoreboard?sortBy={field}` - Get scoreboard
  - sortBy: "correctAnswers" (default) or "duration"

- `GET /players/{playerId}/games` - Get all games for a player

## Database

The application uses H2 in-file database for persistence:
- Database file: `kaardimang-db.mv.db` (created automatically)
- H2 Console: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:file:./kaardimang-db`
  - Username: `sa`
  - Password: (empty)

## Testing

### Unit Tests

Run backend unit tests:
```bash
./mvnw test
```

Tests include:
- `GameServiceTest` - Game logic and session management
- `PlayerServiceTest` - Player registration and retrieval
- `GameSessionTest` - Card deck and game session functionality

### Manual Testing

1. Register multiple players
2. Play games with different outcomes
3. Check the scoreboard and sorting
4. View individual player game history
5. Test timeout functionality (wait 10 seconds without guessing)
6. Test game over when lives run out

## Technology Stack

### Backend
- Java 21
- Spring Boot 3.5.7
- Spring Data JPA
- Hibernate
- H2 Database
- Lombok
- JUnit 5 + Mockito

### Frontend
- React 19
- TypeScript
- React Router 7
- Vite 7

## Features Implemented

- ✅ Standard 52-card deck with proper ranking
- ✅ Hi-Lo gameplay with HIGHER/LOWER/EQUAL options
- ✅ 10-second countdown timer per round
- ✅ Three lives system
- ✅ Player registration and persistence
- ✅ Game history tracking with timestamps
- ✅ Scoreboard with sorting by correct answers or duration
- ✅ View all games for a specific player
- ✅ Unit test coverage for services
- ✅ Clean code structure following reference projects
- ✅ REST API with proper error handling
- ✅ ResponseEntity for consistent API responses
- ✅ @ControllerAdvice for global exception handling

## Clean Code Principles

The code follows these clean code principles:
- Single Responsibility Principle (SRP)
- Separation of concerns (Controller → Service → Repository)
- Meaningful names for classes, methods, and variables
- Small, focused methods
- Proper use of DTOs for data transfer
- Consistent error handling
- Comprehensive unit tests
