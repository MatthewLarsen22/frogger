export const NetworkSystem = (manager, io, serverTick) => {
    const renderables = manager.getEntitiesWith('Position', 'Sprite');
    const snapshot = [];

    for (const id of renderables) {
        const pos = manager.getComponent(id, 'Position');
        const sprite = manager.getComponent(id, 'Sprite');

        const entityData = {
            id,
            x: Math.round(pos.x),
            y: Math.round(pos.y),
            s: sprite.name
        };

        if (manager.hasComponent(id, 'Input')) {
            entityData.seq = manager.getComponent(id, 'Input').lastProcessedSeq;
        }

        snapshot.push(entityData);
    }

    io.emit('u', {
        t: serverTick,
        e: snapshot
    });
}