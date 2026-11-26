
import Phaser from 'phaser';

import { MainMenu } from '../../ui/menus/MainMenu';
import { MenuButton } from '../../ui/menus/MenuButton';
import { SCENE_KEYS } from '../config/SceneKeys';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super(SCENE_KEYS.MENU);
    }

    create(): void {
        const menu = new MainMenu(this);

        menu.create({
            onEnter: () => {
                this.scene.start(SCENE_KEYS.GAME);
            },

            onSettings: () => {
                this.showMessage(
                    'CONFIGURAÇÕES',
                    'As configurações estarão disponíveis em breve.'
                );
            },

            onCredits: () => {
                this.showMessage(
                    'CRÉDITOS',
                    'Mythra - Um RPG de aventura em desenvolvimento.'
                );
            },

            onSocial: () => {
                this.showMessage(
                    'REDES SOCIAIS',
                    'Nossas redes sociais serão divulgadas em breve.'
                );
            },

            onExit: () => {
                this.showMessage(
                    'SAIR',
                    'Para sair, feche a aba do navegador.'
                );
            }
        });
    }

    private showMessage(title: string, message: string): void {
        const panel = this.add.container(640, 360);

        const background = this.add.rectangle(
            0, 0, 540, 260, 0x14251f, 0.98
        ).setStrokeStyle(3, 0xc5ae7d);

        const heading = this.add.text(
            0, -75, title, {
                fontFamily: 'Georgia',
                fontSize: '32px',
                fontStyle: 'bold',
                color: '#ead7a9'
            }
        ).setOrigin(0.5);

        const description = this.add.text(
            0, 0, message, {
                fontFamily: 'Arial',
                fontSize: '19px',
                color: '#e3e5d8',
                align: 'center',
                wordWrap: { width: 440 }
            }
        ).setOrigin(0.5);

        panel.add([
            background,
            heading,
            description
        ]);

        panel.setDepth(100);

        const closeButton = new MenuButton(
            this,
            640,
            475,
            'VOLTAR',
            () => {
                panel.destroy();
                closeButton.container.destroy();
            }
        );

        closeButton.container.setDepth(101);
    }
}
