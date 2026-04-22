import { TILE_SIZE, GAME_WIDTH, GAME_HEIGHT, LANES } from '../../shared/constants.js';

let inputQueue = [];

export const queueInput = (input) => {
    inputQueue.push(input);
};

export const InputSystem = (manager) => {
    while (inputQueue.length > 0) {
        const { socketId, move, sequence } = inputQueue.shift();

        const playerEntities = manager.getEntitiesWith('PlayerInfo', 'Position', 'Input');

        const entityId = playerEntities.find(id => {
            return manager.getComponent(id, 'PlayerInfo').socketId === socketId;
        });

        if (entityId !== undefined && !manager.hasComponent(entityId, 'Hop')) {
            const pos = manager.getComponent(entityId, 'Position');
            const inputComp = manager.getComponent(entityId, 'Input');

            let targetX = pos.x;
            let targetY = pos.y;

            if (move === 'UP')    targetY -= TILE_SIZE;
            if (move === 'DOWN')  targetY += TILE_SIZE;
            if (move === 'LEFT')  targetX -= TILE_SIZE;
            if (move === 'RIGHT') targetX += TILE_SIZE;

            const isInsideX = targetX >= 0 && targetX <= (GAME_WIDTH - TILE_SIZE);
            const isInsideY = targetY >= LANES.GOAL[0] && targetY <= (LANES.SPAWN[0]);

            if (isInsideX && isInsideY) {
                manager.addComponent(entityId, 'Hop', {
                    startX: pos.x,
                    startY: pos.y,
                    targetX: targetX,
                    targetY: targetY,
                    progress: 0,
                    duration: 0.15 // Seconds: lower is faster/snappier
                });
            }

            inputComp.lastProcessedSeq = sequence;
        }
    }
};