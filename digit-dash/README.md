# 🔢 Digit Dash

A fast-paced multiplayer card collection game where the goal is to be the first to collect a set of cards numbered 1 through 9.

## 🚀 How to Run Locally

1. **Navigate to the folder**:
   ```bash
   cd digit-dash
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```

4. **Join the game**:
   - Open `http://localhost:3000` in your browser.
   - Invite friends to join via `http://YOUR_LOCAL_IP:3000`.

## 🎮 Game Rules

1. **The Goal**: Collect one of each card from **1 to 9**.
2. **The Start**: All players roll a 6-sided die. The player with the highest roll goes first, followed by the next highest (descending order).
3. **The Turn**:
   - On your turn, you draw a card.
   - If the card is between **1 and 9** and you don't already have it, you keep it.
   - If the card is **10, J, Q, K, or A**, or if you already possess that number, your turn ends immediately.
4. **Winning**: The first person to complete their set of 1-9 wins! The game continues for the remaining players until they also complete their sets.

## 🛠️ Technical Implementation
- **Backend**: Node.js with Express and Socket.io for real-time synchronization.
- **Frontend**: Vanilla JavaScript, HTML, and CSS.
- **State Management**: The server manages the turn order, the current turn index, and the collections for each player to prevent cheating.
