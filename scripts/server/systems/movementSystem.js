import { GAME_WIDTH, TILE_SIZE } from '../../shared/constants.js';

export const MovementSystem = (manager, dt) => {

    const velocityEntities = manager.getEntitiesWith('Position', 'Velocity');

    for (const id of velocityEntities) {
        if (manager.hasComponent(id, 'Hop')) continue;

        const pos = manager.getComponent(id, 'Position');
        const vel = manager.getComponent(id, 'Velocity');

        pos.x += vel.x * dt;
        pos.y += vel.y * dt;

        if (pos.x > GAME_WIDTH + (3*TILE_SIZE) || pos.x < -3 * TILE_SIZE) {
            manager.destroyEntity(id);
        }
    }

    const hoppers = manager.getEntitiesWith('Position', 'Hop');

    for (const id of hoppers) {
        const pos = manager.getComponent(id, 'Position');
        const hop = manager.getComponent(id, 'Hop');

        hop.progress += dt / hop.duration;

        if (hop.progress >= 1) {
            pos.x = hop.targetX;
            pos.y = hop.targetY;

            manager.removeComponent(id, 'Hop');
        } else {
            pos.x = hop.startX + (hop.targetX - hop.startX) * hop.progress;
            pos.y = hop.startY + (hop.targetY - hop.startY) * hop.progress;
        }
    }
};