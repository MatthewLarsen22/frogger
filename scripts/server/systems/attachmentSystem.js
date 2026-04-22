export const AttachmentSystem = (manager, dt) => {
    const attachedEntities = manager.getEntitiesWith('Position', 'AttachedTo');

    for (const frogId of attachedEntities) {
        const attachment = manager.getComponent(frogId, 'AttachedTo');
        const frogPos = manager.getComponent(frogId, 'Position');

        const logId = attachment.parentId;

        if (!manager.entities.has(logId)) {
            manager.removeComponent(frogId, 'AttachedTo');
            continue;
        }

        const logPos = manager.getComponent(logId, 'Position');
        const logVel = manager.getComponent(logId, 'Velocity');

        if (!manager.hasComponent(frogId, 'Hop')) {
            frogPos.x = logPos.x + attachment.offsetX;
        } else {
            const hop = manager.getComponent(frogId, 'Hop');
            const shift = logVel.x * dt;

            hop.startX += shift;
            hop.targetX += shift;
        }
    }
};