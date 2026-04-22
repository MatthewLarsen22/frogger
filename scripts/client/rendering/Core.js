MyGame.renderer.core = (function() {
    'use strict';
    let canvas = null;
    let context = null;
    let world = {
        size: 0,
        top: 0,
        left: 0
    };
    let resizeHandlers = []

    function resizeCanvas() {
        let smallestSize = 0;
        let handler = null;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;


        if (canvas.width < canvas.height) {
            smallestSize = canvas.width;
            world.size = smallestSize * 0.8;
            world.left = Math.floor(canvas.width * 0.1);
            world.top = (canvas.height - world.size) / 2  + (canvas.height * 0.05);
        } else {
            smallestSize = canvas.height;
            world.size = smallestSize * 0.8;
            world.top = Math.floor(canvas.height * 0.1) + (canvas.height * 0.05);
            world.left = (canvas.width - world.size) /2;
        }

        for (handler in resizeHandlers) {
            resizeHandlers[handler](true);
        }
    }

    function notifyResize(handler) {
        resizeHandlers.push(handler);
    }

    function toggleFullScreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }

    function clearCanvas() {
        context.clearRect(0, 0, canvas.width, canvas.height);
        drawRectangle("yellow", 0, 0, 1, 1, true);
    }

    function initialize() {
        canvas = document.getElementById('canvas');
        context = canvas.getContext('2d');

        window.addEventListener('resize', () => {
            resizeCanvas();
        }, false);
        window.addEventListener('orientationchange', () => {
            resizeCanvas();
        }, false);

        resizeCanvas();
    }

    function drawText(spec) {
    console.log("Drawing text", spec.text);
        context.font = spec.font;
        context.fillStyle = spec.fill;
        context.textBaseline = 'top';

        context.fillText(
            spec.text,
            world.left + spec.position.x * world.size,
            world.top + spec.position.y * world.size
        );
    }

    function measureTextHeight(spec) {
        let height = 0;
        context.save();

        context.font = spec.font;
        context.fillStyle = spec.fill;

        height = context.measureText('m').width / world.size;

        context.restore();

        return height;
    }

    function measureTextWidth(spec) {
        let width = 0;
        context.save();

        context.font = spec.font;
        context.fillStyle = spec.fill;

        width = context.measureText(spec.text).width / world.size;

        context.restore();

        return width;
    }

    function drawLine(style, pt1, pt2) {
        context.strokeStyle = style;
        context.beginPath();
        context.moveTo(
            0.5 + world.left + (pt1.x * world.size),
            0.5 * world.top + (pt1.y * world.size)
        );
        context.lineTo(
            0.5 + world.left + (pt2.x * world.size),
            0.5 + world.top + (pt2.y * world.size)
        );
    }

    function drawCircle(style, center, radius) {
        context.strokeStyle = style;
        context.beginPath();
        context.arc(
            0.5 + world.left + (center.x * world.size),
            0.5 + world.top + (center.y * world.size),
            radius * world.size,
            0,
            2 * Math.PI
        );
        context.stroke();
    }

    function drawRectangle(style, left, top, width, height, shouldFill) {
        if (shouldFill) {
            context.fillStyle = style;
            context.fillRect(
                0.5 + world.left + (left * world.size),
                0.5 + world.top + (top * world.size),
                width * world.size,
                height * world.size
            );
        } else {
            context.strokeStyle = style;
            context.strokeRect(
                0.5 + world.left + (left * world.size),
                0.5 + world.top + (top * world.size),
                width * world.size,
                height * world.size
            );
        }
    }

    function drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight) {
        context.drawImage(
            image,
            sx,
            sy,
            sWidth,
            sHeight,
            dx * world.size + world.left,
            dy * world.size + world.top,
            dWidth * world.size,
            dHeight * world.size
        );
    }

    function saveContext() {
        context.save();
    }

    function restoreContext() {
        context.restore();
    }

    function rotateCanvas(center, rotation) {
        context.translate(
            center.x * world.size + world.left,
            center.y * world.size + world.top
        );
        context.rotate(rotation);
        context.translate(
            -(center.x * world.size + world.left),
            -(center.y * world.size + world.top)
        );
    }

    function clientToWorld(clientX, clientY) {
        return {
            x: (clientX - world.left) / world.size,
            y: (clientY - world.top) / world.size
        };
    }

    return {
        initialize: initialize,
        toggleFullScreen: toggleFullScreen,
        clearCanvas: clearCanvas,
        drawText: drawText,
        measureTextHeight: measureTextHeight,
        measureTextWidth: measureTextWidth,
        drawLine: drawLine,
        drawRectangle: drawRectangle,
        drawCircle: drawCircle,
        drawImage: drawImage,
        saveContext: saveContext,
        restoreContext: restoreContext,
        rotateCanvas: rotateCanvas,
        clientToWorld: clientToWorld,
        notifyResize: notifyResize
    }
}());