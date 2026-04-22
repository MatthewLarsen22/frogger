import { LANES } from '../../shared/constants.js';
import { createVehicle, createLog, createFrog } from '../entities/prefabs.js';

let pendingPlayers = [];

export const queuePlayerSpawn = (socketId, name = "Frogger") => {
    pendingPlayers.push({ socketId, name });
};

export const SpawnSystem = (manager, dt) => {
    while (pendingPlayers.length > 0) {
        const {socketId, name} = pendingPlayers.shift();

        createFrog(manager, socketId, name, { x: 400, y: LANES.SPAWN[0]});
    }

    const spawners = manager.getEntitiesWith('SpawnConfig', 'SpawnTimer', 'Position');

    for (const id of spawners) {
        const config = manager.getComponent(id, 'SpawnConfig');
        const timer = manager.getComponent(id, 'SpawnTimer');
        const pos = manager.getComponent(id, 'Position');

        timer.value -= dt;

        if (timer.value <= 0) {
            switch (config.type) {
                case 'VEHICLE':
                    createVehicle(manager, pos.x, pos.y, config.speed);
                    break;
                case 'LOG':
                    createLog(manager, pos.x, pos.y, config.speed);
                    break;
                default:
                    break;
            }

            timer.value = config.interval + (Math.random() * 0.5);
        }
    }
};