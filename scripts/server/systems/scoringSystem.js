import { TILE_SIZE } from '../../shared/constants.js'

export const ScoringSystem = (manager, io) => {
    const players = manager.getEntitiesWith('Position', 'Score', 'PlayerInfo');

    for (const pId of players) {
        const pos = manager.getComponent(pId, 'Position');
        const score = manager.getComponent(pId, 'Score');

        if (pos.y < score.maxLaneReached) {
            const laneDiff = (score.maxLaneReached - pos.y) / TILE_SIZE;
            score.current += laneDiff * 10;
            score.maxLaneReached = pos.y;
        }

        const goals = manager.getEntitiesWith('Position', 'Collider', 'Goal');

        for (const gId of goals) {
            const goal = manager.getComponent(gId, 'Goal');
            if (goal.isOccupied) continue;

            const gPos = manager.getComponent(gId, 'Position');
            const gCol = manager.getComponent(gId, 'Collider');
            const pCol = manager.getComponent(pId, 'Collider');

            if (checkAABB(pos, pCol, gPos, gCol)) {
                goal.isOccupied = true;
                score.current += goal.points;

                resetPlayer(manager, pId)

                io.emit('goal_reached', {playerId: pId, goalId: gId, newScore: score.current});
            }
        }
    }
};

const resetPlayer = (manager, pId) => {
    const pos = manager.getComponent(pId, 'Position');
    const score = manager.getComponent(pId, 'Score');
    pos.x = START_X;
    pos.y = START_Y;
    score.maxLaneReached = START_Y;
}