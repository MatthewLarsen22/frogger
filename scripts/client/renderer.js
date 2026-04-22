import { LANES, COLORS, TILE_SIZE, GAME_WIDTH, GAME_HEIGHT } from '../shared/constants.js';

export class Renderer {
    constructor(ctx) {
        this.ctx = ctx;
    }

    draw(entities) {
        // 1. Draw Default Background (Road)
        this.ctx.fillStyle = COLORS.ROAD;
        this.ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        // 2. Draw the Water (River Lanes)
        this.ctx.fillStyle = COLORS.WATER;
        LANES.RIVER.forEach(y => {
            this.ctx.fillRect(0, y, GAME_WIDTH, TILE_SIZE);
        });

        // 3. Draw Safe Zones (Grass/Median/Spawn)
        this.ctx.fillStyle = COLORS.GRASS;

        // Combine all safe lane arrays into one loop for efficiency
        const safeLanes = [...LANES.GOAL, ...LANES.MEDIAN, ...LANES.SPAWN];
        safeLanes.forEach(y => {
            this.ctx.fillRect(0, y, GAME_WIDTH, TILE_SIZE);
        });

        for (const entity of entities) {
            if (entity.s === 'log_long' && entity.x !== undefined && entity.y !== undefined) {
                this.drawEntity(entity.x, entity.y, entity.s);
            }
        }

        for (const entity of entities) {
            if (entity.s === 'frog_idle' && entity.x !== undefined && entity.y !== undefined) {
                this.drawEntity(entity.x, entity.y, entity.s);
            }
        }

        for (const entity of entities) {
            if (entity.s === 'car_red' && entity.x !== undefined && entity.y !== undefined) {
                this.drawEntity(entity.x, entity.y, entity.s);
            }
        }
    }

    drawEntity(x, y, spriteType) {
        // Simple colorful placeholders based on sprite type
        if (spriteType === 'frog_idle') {
            this.ctx.fillStyle = COLORS.FROG; // White for the player to stand out
            this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
//            this.ctx.fillRect(x + 5, y + 5, TILE_SIZE - 10, TILE_SIZE - 10);
        } else if (spriteType === 'car_red') {
            this.ctx.fillStyle = COLORS.CAR;
            this.ctx.fillRect(x, y, TILE_SIZE * 1.5, TILE_SIZE);
        } else if (spriteType === 'log_long') {
            this.ctx.fillStyle = COLORS.LOG; // Saddle Brown
            this.ctx.fillRect(x, y, TILE_SIZE * 3, TILE_SIZE);
        }
    }
}