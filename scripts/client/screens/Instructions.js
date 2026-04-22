MyGame.screens['instructions'] = (function(manager) {
    'use strict';

    function initialize() {
        document.getElementById('instructions-back-button').addEventListener(
            'click',
            function() { manager.showScreen('main-menu'); }
        );
    }

    function run() {
        // no-op
    }

    return {
        initialize : initialize,
        run : run
    };
}(MyGame.manager));