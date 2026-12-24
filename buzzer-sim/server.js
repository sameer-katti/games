const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

let players = {}; // socketId -> { name, isAdmin }
let winnerId = null;
let isLocked = false;

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join', (name) => {
        if (!name || name.trim() === '') return;

        const isAdmin = Object.keys(players).length === 0; // First person to join is Admin
        players[socket.id] = { 
            name: name.trim(), 
            isAdmin: isAdmin 
        };

        console.log(`${name} joined as ${isAdmin ? 'Admin' : 'Player'}`);
        
        // Send their role back to them
        socket.emit('init', { 
            isAdmin: isAdmin, 
            name: players[socket.id].name 
        });

        // Update everyone with the new player list
        io.emit('updatePlayerList', Object.values(players).map(p => p.name));
    });

    socket.on('buzz', () => {
        if (isLocked) return; // Already someone buzzed in

        // First person to hit the server's buzz event wins
        winnerId = socket.id;
        isLocked = true;

        const winnerName = players[winnerId].name;
        console.log(`BUZZ! ${winnerName} was first!`);

        // Notify everyone who won
        io.emit('buzzerWinner', { 
            winnerName: winnerName, 
            winnerId: winnerId 
        });
    });

    socket.on('reset', () => {
        // Only admins should be able to reset (optional check)
        if (players[socket.id]?.isAdmin) {
            winnerId = null;
            isLocked = false;
            console.log('Buzzer reset');
            io.emit('buzzerReset');
        }
    });

    socket.on('disconnect', () => {
        if (players[socket.id]) {
            const name = players[socket.id].name;
            delete players[socket.id];
            console.log(`${name} disconnected`);
            io.emit('updatePlayerList', Object.values(players).map(p => p.name));
            
            // If the winner disconnected, reset the buzzer
            if (winnerId === socket.id) {
                winnerId = null;
                isLocked = false;
                io.emit('buzzerReset');
            }
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Buzzer server running on http://localhost:${PORT}`);
});
