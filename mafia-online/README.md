# 🏙️ Mafia Online (Server-Based)

This is a real-time, server-based version of Mafia where each player joins from their own device.

## 🚀 How to Run Locally

1. **Navigate to the folder**:
   ```bash
   cd mafia-online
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
   - Open your browser and go to `http://localhost:3000`.
   - If you want other people on your local network to join, they should go to `http://YOUR_LOCAL_IP:3000`.

## 🛠️ How it Works
- **Lobby**: Players enter their names and join the session.
- **Role Assignment**: When the game starts, the server randomly assigns roles (Mafia, Doctor, Detective, Citizen) and sends them privately to each player.
- **Game Loop**: Players use their own devices to see their roles and the list of active players.

## ⚠️ Note on Hosting
Unlike the other games in the hub, **this game cannot be hosted on GitHub Pages** because it requires a Node.js backend. To put this online, you would need a service like:
- [Render](https://render.com)
- [Railway](https://railway.app)
- [Heroku](https://heroku.com)
