MyGame.screens['high-scores'] = (function(manager) {
    'use strict';

    function initialize() {
        document.getElementById('high-scores-back-button').addEventListener(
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