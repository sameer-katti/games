const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const ROLES = {
    MAFIA: { name: "Mafia", desc: "Kill one citizen every night. Your goal is to outnumber the citizens." },
    DOCTOR: { name: "Doctor", desc: "Save one person from being killed every night. You can save yourself!" },
    DETECTIVE: { name: "Detective", desc: "Investigate one person every night to see if they are Mafia." },
    CITIZEN: { name: "Citizen", desc: "Find the mafia through discussion and voting." }
};

let players = {}; // socketId -> { name, role, isAlive }
let gameState = 'LOBBY'; // LOBBY or PLAYING

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('join', (name) => {
        if (!name || name.trim() === '') return;
        
        players[socket.id] = { 
            name: name.trim(), 
            role: null, 
            isAlive: true 
        };
        
        console.log(`${name} joined the game`);
        
        // Update everyone on the player list
        io.emit('updatePlayerList', Object.values(players).map(p => p.name));
    });

    socket.on('startGame', () => {
        const playerCount = Object.keys(players).length;
        if (playerCount < 4) {
            socket.emit('error', 'Need at least 4 players to start!');
            return;
        }

        gameState = 'PLAYING';
        assignRoles();
        
        // Notify all players that the game started and send roles
        io.emit('gameStarted');
        
        // Send roles individually
        Object.keys(players).forEach(id => {
            io.to(id).emit('assignRole', players[id].role);
        });
    });

    socket.on('disconnect', () => {
        if (players[socket.id]) {
            const name = players[socket.id].name;
            delete players[socket.id];
            console.log(`${name} disconnected`);
            io.emit('updatePlayerList', Object.values(players).map(p => p.name));
        }
    });
});

function assignRoles() {
    const ids = Object.keys(players);
    const shuffledIds = [...ids].sort(() => Math.random() - 0.5);
    
    const mafiaCount = Math.max(1, Math.floor(ids.length / 3));
    
    shuffledIds.forEach((id, index) => {
        if (index < mafiaCount) {
            players[id].role = ROLES.MAFIA;
        } else if (index === mafiaCount) {
            players[id].role = ROLES.DOCTOR;
        } else if (index === mafiaCount + 1) {
            players[id].role = ROLES.DETECTIVE;
        } else {
            players[id].role = ROLES.CITIZEN;
        }
    });
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Mafia server running on http://localhost:${PORT}`);
});
