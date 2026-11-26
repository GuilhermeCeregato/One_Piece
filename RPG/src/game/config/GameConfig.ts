
import Phaser from 'phaser';

import { GAME_SETTINGS } from './GameSettings';

export const GAME_CONFIG: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,

    parent: 'game',

    width: GAME_SETTINGS.WIDTH,
    height: GAME_SETTINGS.HEIGHT,

    backgroundColor: GAME_SETTINGS.BACKGROUND_COLOR,

    pixelArt: GAME_SETTINGS.PIXEL_ART,

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    physics: {
        default: 'arcade',

        arcade: {
            debug: false
        }
    },

    scene: []
};
