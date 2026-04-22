export const Components = {
    Position: (x = 0, y = 0) => ({ x, y }),
    Velocity: (x = 0, y = 0) => ({ x, y }),
    Sprite: (name) => ({ name }),
    Collider: (width, height, type) => ({ width, height, type }),
    PlayerInfo: (socketId, name) => ({ socketId, name, lives: 3, score: 0 }),
    Hop: (startX, startY, targetX, targetY) => ({
        startX, startY, targetX, targetY,
        progress: 0,
        duration: 0.15
    }),
    AttachedTo: (parentId, offsetX = 0) => ({ parentId, offsetX }),
    SpawnConfig: (type, interval, speed) => ({ type, interval, speed }),
    SpawnTimer: (value) => ({ value }),
    Score: (startY) => ({ current: 0, maxLaneReached: startY })
};