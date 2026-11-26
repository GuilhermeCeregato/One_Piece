
import Phaser from 'phaser';

import { GAME_CONFIG } from './game/config/GameConfig';

import { BootScene } from './game/scenes/BootScene';
import { MenuScene } from './game/scenes/MenuScene';
import { GameScene } from './game/scenes/GameScene';

const game = new Phaser.Game({
    ...GAME_CONFIG,

    scene: [
        BootScene,
        MenuScene,
        GameScene
    ]
});
