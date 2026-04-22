MyGame.screens['game-play'] = (function(manager) {
    'use strict';

    function initialize() {
        // no-op
    }

    function run() {
        MyGame.main.initialize();
    }

    return {
        initialize : initialize,
        run : run
    };
}(MyGame.manager));