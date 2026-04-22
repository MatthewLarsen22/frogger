// ----------------------------------------------------------------------------
//
// This file contains the main menu including buttons to go to play a new game,
// open the credits page, and display the high scores.
//
// ----------------------------------------------------------------------------

MyGame.screens['main-menu'] = (function(manager) {
    'use strict';

    function initialize() {
        // Setup each of menu events for the screens
        document.getElementById('new-game-button').addEventListener(
            'click',
            function() {manager.showScreen('game-play'); }
        );
        document.getElementById('settings-button').addEventListener(
            'click',
            function() { manager.showScreen('settings'); }
        );
        document.getElementById('high-scores-button').addEventListener(
            'click',
            function() { manager.showScreen('high-scores'); }
        );
        document.getElementById('instructions-button').addEventListener(
            'click',
            function() { manager.showScreen('instructions'); }
        );
        document.getElementById('credits-button').addEventListener(
            'click',
            function() { manager.showScreen('credits'); }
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