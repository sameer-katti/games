# 🚨 Real-Time Buzzer Simulation

A professional-grade buzzer system for trivia, classrooms, or game shows. This is a server-based application that allows multiple devices to compete for the first "Buzz."

## 🚀 How to Run Locally

1. **Navigate to the folder**:
   ```bash
   cd buzzer-sim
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
   - Open `http://localhost:3000` on your browser.
   - To let other players join from their phones, use your local IP: `http://YOUR_LOCAL_IP:3000`.

## 🎮 How it Works

### 👑 The Host (Admin)
- The **first person to join** the session is automatically assigned as the **Host**.
- The Host sees the **Admin Panel**, which displays exactly who buzzed in first.
- The Host is the only one who can click the **"Reset Buzzer"** button to clear the winner and start a new round.

### 🕹️ The Players
- Players see a massive **BUZZ!** button.
- As soon as one player hits the button, the server locks everyone else out.
- The winner's screen will flash and show a "YOU WON!" message.

## 🛠️ Technical Details
- **Backend**: Node.js with Express and Socket.io.
- **Frontend**: Vanilla JavaScript, HTML, and CSS.
- **Real-time**: Uses WebSockets to ensure millisecond-level accuracy for who buzzed first.
