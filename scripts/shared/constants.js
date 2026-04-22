export const TILE_SIZE = 40;
export const GRID_WIDTH = 20;//23
export const GRID_HEIGHT = 15;

export const GAME_WIDTH = GRID_WIDTH * TILE_SIZE;
export const GAME_HEIGHT = GRID_HEIGHT * TILE_SIZE;

export const LANES = {
    GOAL: [1 * TILE_SIZE],
    RIVER: [2 * TILE_SIZE, 3 * TILE_SIZE, 4 * TILE_SIZE, 5 * TILE_SIZE, 6 * TILE_SIZE],
    MEDIAN: [7 * TILE_SIZE],
    ROAD: [8 * TILE_SIZE, 9 * TILE_SIZE, 10 * TILE_SIZE, 11 * TILE_SIZE, 12 * TILE_SIZE],
    SPAWN: [13 * TILE_SIZE]
};

export const COLORS = {
    WATER: '#0000ff',
    GRASS: '#00ff00',
    ROAD: '#333333',
    FROG: '#ffffff',
    CAR: '#ff4444',
    LOG: '#8B4513',
};