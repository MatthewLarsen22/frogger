export const checkAABB = (pos1, col1, pos2, col2) => {
    // If any of these are true, there is NO collision
    return (
        pos1.x < pos2.x + col2.width &&
        pos1.x + col1.width > pos2.x &&
        pos1.y < pos2.y + col2.height &&
        pos1.y + col1.height > pos2.y
    );
};

export const getDistance = (x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
};