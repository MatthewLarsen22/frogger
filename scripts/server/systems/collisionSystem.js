import { LANES, TILE_SIZE } from '../../shared/constants.js';
import { checkAABB } from '../../shared/physicsUtils.js';

export const CollisionSystem = (manager) => {
    const players = manager.getEntitiesWith('Position', 'Collider', 'PlayerInfo');
    const hazards = manager.getEntitiesWith('Position', 'Collider', 'Hazard');
    const platforms = manager.getEntitiesWith('Position', 'Collider', 'Platform');

    for (const pId of players) {
        if (manager.hasComponent(pId, 'Hop')) continue;

        const pPos = manager.getComponent(pId, 'Position');
        const pCol = manager.getComponent(pId, 'Collider');

        let onPlatform = false;

        for (const hId of hazards) {
            const hPos = manager.getComponent(hId, 'Position');
            const hCol = manager.getComponent(hId, 'Collider');

            if (checkAABB(pPos, pCol, hPos, hCol)) {
                handleDeath(manager, pId);
                break;
            }
        }

        for (const platId of platforms) {
            const platPos = manager.getComponent(platId, 'Position');
            const platCol = manager.getComponent(platId, 'Collider');

            if (checkAABB(pPos, pCol, platPos, platCol)) {
                onPlatform = true;

                const currentAttachment = manager.getComponent(pId, 'AttachedTo');

                if (!currentAttachment || currentAttachment.parentId !== platId) {
                    manager.removeComponent(pId, 'AttachedTo');
                    manager.addComponent(pId, 'AttachedTo', {
                        parentId: platId,
                        offsetX: pPos.x - platPos.x
                    });
                }
                break;
            }
        }

        if (!onPlatform) {
            manager.removeComponent(pId, 'AttachedTo');

            if (isOverWater(pPos)) {
                handleDeath(manager, pId);
            }
        }
    }
};

const handleDeath = (manager, id) => {
    const info = manager.getComponent(id, 'PlayerInfo');
    info.lives -= 1;

    const pos = manager.getComponent(id, 'Position');
    pos.x = 400;
    pos.y = LANES.SPAWN[0];
};

const isOverWater = (pos) => {
    return LANES.RIVER.includes(pos.y);
}