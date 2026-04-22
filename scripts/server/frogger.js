import { GAME_WIDTH, LANES, TILE_SIZE } from '../shared/constants.js';

import { InputSystem } from './systems/inputSystem.js';
import { SpawnSystem } from './systems/spawnSystem.js';
import { AttachmentSystem } from './systems/attachmentSystem.js';
import { MovementSystem } from './systems/movementSystem.js';
import { CollisionSystem } from './systems/collisionSystem.js';
import { ScoringSystem } from './systems/scoringSystem.js';
import { NetworkSystem } from './systems/networkSystem.js';

export class Frogger {
    constructor(entityManager, io) {
        this.entityManager = entityManager;
        this.io = io;
        this.isRunning = false;
        this.fps = 60;
        this.frameDuration = BigInt(Math.floor(1000000000 / this.fps))
        this.lastTime = process.hrtime.bigint();
        this.serverTick = 0;
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;

        const logSpawnerId = this.entityManager.createEntity();
        this.entityManager.addComponent(logSpawnerId, 'SpawnConfig', { type: 'LOG', interval: 3, speed: 3 * TILE_SIZE });
        this.entityManager.addComponent(logSpawnerId, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(logSpawnerId, 'Position', { x: 0, y: LANES.RIVER[0] });

        const logSpawnerId2 = this.entityManager.createEntity();
        this.entityManager.addComponent(logSpawnerId2, 'SpawnConfig', { type: 'LOG', interval: 6, speed: -4 * TILE_SIZE });
        this.entityManager.addComponent(logSpawnerId2, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(logSpawnerId2, 'Position', { x: GAME_WIDTH, y: LANES.RIVER[1] });

        const logSpawnerId3 = this.entityManager.createEntity();
        this.entityManager.addComponent(logSpawnerId3, 'SpawnConfig', { type: 'LOG', interval: 5, speed: 2 * TILE_SIZE });
        this.entityManager.addComponent(logSpawnerId3, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(logSpawnerId3, 'Position', { x: 0, y: LANES.RIVER[2] });

        const logSpawnerId4 = this.entityManager.createEntity();
        this.entityManager.addComponent(logSpawnerId4, 'SpawnConfig', { type: 'LOG', interval: 8, speed: 1 * TILE_SIZE });
        this.entityManager.addComponent(logSpawnerId4, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(logSpawnerId4, 'Position', { x: 0, y: LANES.RIVER[3] });

        const logSpawnerId5 = this.entityManager.createEntity();
        this.entityManager.addComponent(logSpawnerId5, 'SpawnConfig', { type: 'LOG', interval: 3, speed: -2 * TILE_SIZE });
        this.entityManager.addComponent(logSpawnerId5, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(logSpawnerId5, 'Position', { x: GAME_WIDTH, y: LANES.RIVER[4] });



        const vehicleSpawnerId = this.entityManager.createEntity();
        this.entityManager.addComponent(vehicleSpawnerId, 'SpawnConfig', { type: 'VEHICLE', interval: 12, speed: -1 * TILE_SIZE });
        this.entityManager.addComponent(vehicleSpawnerId, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(vehicleSpawnerId, 'Position', { x: GAME_WIDTH, y: LANES.ROAD[0] });

        const vehicleSpawnerId2 = this.entityManager.createEntity();
        this.entityManager.addComponent(vehicleSpawnerId2, 'SpawnConfig', { type: 'VEHICLE', interval: 4, speed: 4 * TILE_SIZE });
        this.entityManager.addComponent(vehicleSpawnerId2, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(vehicleSpawnerId2, 'Position', { x: 0, y: LANES.ROAD[1] });

        const vehicleSpawnerId3 = this.entityManager.createEntity();
        this.entityManager.addComponent(vehicleSpawnerId3, 'SpawnConfig', { type: 'VEHICLE', interval: 6, speed: -2 * TILE_SIZE });
        this.entityManager.addComponent(vehicleSpawnerId3, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(vehicleSpawnerId3, 'Position', { x: GAME_WIDTH, y: LANES.ROAD[2] });

        const vehicleSpawnerId4 = this.entityManager.createEntity();
        this.entityManager.addComponent(vehicleSpawnerId4, 'SpawnConfig', { type: 'VEHICLE', interval: 8, speed: 6 * TILE_SIZE });
        this.entityManager.addComponent(vehicleSpawnerId4, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(vehicleSpawnerId4, 'Position', { x: 0, y: LANES.ROAD[3] });

        const vehicleSpawnerId5 = this.entityManager.createEntity();
        this.entityManager.addComponent(vehicleSpawnerId5, 'SpawnConfig', { type: 'VEHICLE', interval: 2, speed: -2.5 * TILE_SIZE });
        this.entityManager.addComponent(vehicleSpawnerId5, 'SpawnTimer', { value: 0 });
        this.entityManager.addComponent(vehicleSpawnerId5, 'Position', { x: GAME_WIDTH, y: LANES.ROAD[4] });

        this.tick();
    }

    tick() {
        if (!this.isRunning) return;

        this.serverTick++;

        const currentTime = process.hrtime.bigint();
        const deltaTime = Number(currentTime - this.lastTime) / 1000000000;
        this.lastTime = currentTime;

        this.update(deltaTime);

        const timeTaken = process.hrtime.bigint() - currentTime;
        const remainingTime = this.frameDuration - timeTaken;

        setTimeout(() => this.tick(), Math.max(0, Number(remainingTime) / 1000000));
    }

    update(dt) {
        const manager = this.entityManager;

        InputSystem(manager);
        SpawnSystem(manager, dt);
        MovementSystem(manager, dt);
        CollisionSystem(manager);
        AttachmentSystem(manager, dt);
        ScoringSystem(manager, this.io);
        NetworkSystem(manager, this.io, this.serverTick);


        if (this.serverTick % 100 === 0) {
            console.log(`--- [System Health] ---`);
            console.log(`Total Entities: ${this.entityManager.entities.size}`);

            // Track specific categories to ensure the "Destroy & Respawn" cycle is balanced
            const vehicles = this.entityManager.getEntitiesWith('Hazard').length;
            const logs = this.entityManager.getEntitiesWith('Platform').length;
            const players = this.entityManager.getEntitiesWith('PlayerInfo').length;
            console.log(`Vehicles: ${vehicles} | Logs: ${logs} | Players: ${players}`);
        }
    }
}