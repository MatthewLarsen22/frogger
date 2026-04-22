import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

import { EntityManager } from './scripts/server/entityManager.js';
import { Frogger } from './scripts/server/frogger.js';
import { queueInput } from './scripts/server/systems/inputSystem.js';
import { queuePlayerSpawn } from './scripts/server/systems/spawnSystem.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const PORT = 3000;

app.use(express.static(__dirname));

const manager = new EntityManager();
const game = new Frogger(manager, io);

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Spawn a new frog for this player
    queuePlayerSpawn(socket.id);

    // Listen for move commands from the client
    socket.on('move', (data) => {
        // Data should be { move: 'UP', sequence: 123 }
        queueInput({
            socketId: socket.id,
            move: data.move,
            sequence: data.sequence
        });
    });

    socket.on('disconnect', () => {
        console.log(`[NETWORK] User disconnected: ${socket.id}`);

        const playerEntities = manager.getEntitiesWith('PlayerInfo');
            let found = false;

            for (const id of playerEntities) {
                const info = manager.getComponent(id, 'PlayerInfo');

                if (info.socketId === socket.id) {
                    console.log(`[CLEANUP] Found player entity ${id}. Destroying now...`);
                    manager.destroyEntity(id);
                    found = true;
                    break;
                }
            }

            if (!found) {
                console.warn(`[CLEANUP] Could not find an entity for socket ${socket.id}`);
            }
    });
});

httpServer.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    game.start();
});