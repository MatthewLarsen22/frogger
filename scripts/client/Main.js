MyGame.main = (function(renderer, components, model) {
    'use strict';
    let lastTimeStamp = performance.now();
    let frameTimes = [];
    let textFPS = components.Text({
        text: 'fps',
        font: '16px Arial, sans-serif',
        fill: 'rgba(0, 0, 0, 1)',
        position: { x: 1.025, y: 0.00 }
    });

    function processInput(elapsedTime) {
        model.processInput(elapsedTime);
    }

    function update(elapsedTime) {
        model.update(elapsedTime);
    }

    function render(elapsedTime) {
        let averageTime = 0;
        let fps = 0;

        renderer.core.clearCanvas();
        model.render(renderer);

        frameTimes.push(elapsedTime);
        if (frameTimes.length > 50) {
            frameTimes = frameTimes.slice(1);
            averageTime = frameTimes.reduce((a, b) => { return a + b; }) / frameTimes.length;

            fps = Math.floor((1 / averageTime) * 10000) / 10;
            textFPS.text = 'fps: ' + fps;
            renderer.Text.render(textFPS);
        }
    }

    function gameLoop(time) {
        let elapsedTime = (time - lastTimeStamp);
        lastTimeStamp = time;

        processInput(elapsedTime);
        update(elapsedTime);
        render(elapsedTime);

        requestAnimationFrame(gameLoop);
    }

    function initialize() {
        renderer.core.initialize();

        textFPS.height = renderer.core.measureTextHeight(textFPS);
        textFPS.width = renderer.core.measureTextWidth(textFPS);

        model.initialize();

        requestAnimationFrame(gameLoop);
    }

    return {
        initialize: initialize
    };

}(MyGame.renderer, MyGame.components, MyGame.model));