import { Components } from '../../shared/Components.js';
import { TILE_SIZE, GAME_HEIGHT } from '../../shared/Constants.js';

export const createFrog = (manager, socketId, name, startPos) => {
    const id = manager.createEntity();
    const x = startPos?.x ?? (TILE_SIZE * 10);
    const y = startPos?.y ?? (GAME_HEIGHT - TILE_SIZE);

    manager.addComponent(id, 'Position', Components.Position(x, y));
    manager.addComponent(id, 'Velocity', Components.Velocity(0, 0));
    manager.addComponent(id, 'Input', { lastProcessedSeq: 0 });
    manager.addComponent(id, 'Sprite', Components.Sprite('frog_idle'));
    manager.addComponent(id, 'Collider', Components.Collider(TILE_SIZE, TILE_SIZE, 'PLAYER'));
    manager.addComponent(id, 'PlayerInfo', Components.PlayerInfo(socketId, name));
    manager.addComponent(id, 'Score', Components.Score(y));
    return id;
};

export const createVehicle = (manager, x, y, speed) => {
    const id = manager.createEntity();
    manager.addComponent(id, 'Position', Components.Position(x, y));
    manager.addComponent(id, 'Velocity', Components.Velocity(speed, 0));
    manager.addComponent(id, 'Sprite', Components.Sprite('car_red'));
    manager.addComponent(id, 'Collider', Components.Collider(TILE_SIZE * 1.5, TILE_SIZE, 'HAZARD'));
    manager.addComponent(id, 'Hazard', {});
    return id;
};

export const createLog = (manager, x, y, speed) => {
    const id = manager.createEntity();
    manager.addComponent(id, 'Position', Components.Position(x, y));
    manager.addComponent(id, 'Velocity', Components.Velocity(speed, 0));
    manager.addComponent(id, 'Sprite', Components.Sprite('log_long'));
    manager.addComponent(id, 'Collider', Components.Collider(TILE_SIZE * 3, TILE_SIZE, 'PLATFORM'));
    manager.addComponent(id, 'Platform', {});
    return id;
};