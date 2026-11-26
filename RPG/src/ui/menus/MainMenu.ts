
import Phaser from 'phaser';
import { MenuButton } from './MenuButton';

interface MenuActions {
    onEnter: () => void;
    onSettings: () => void;
    onCredits: () => void;
    onSocial: () => void;
    onExit: () => void;
}

export class MainMenu {
    private scene: Phaser.Scene;

    constructor(scene: Phaser.Scene) {
        this.scene = scene;
    }

    create(actions: MenuActions): void {
        this.createBackground();
        this.createClouds();
        this.createForest();
        this.createParticles();
        this.createMenu(actions);
    }


private createBackground(): void {
    const scene = this.scene;

    // Céu
    scene.add.rectangle(
        640, 360, 1280, 720, 0x86b7c5
    );

    // Sol
    scene.add.circle(
        210, 145, 65, 0xf8dfa0
    );

    // Montanhas distantes
    const mountains = scene.add.graphics();

    mountains.fillStyle(0x668c91, 1);

    mountains.fillPoints([
        new Phaser.Math.Vector2(0, 390),
        new Phaser.Math.Vector2(220, 140),
        new Phaser.Math.Vector2(430, 390)
    ], true);

    mountains.fillPoints([
        new Phaser.Math.Vector2(270, 390),
        new Phaser.Math.Vector2(550, 100),
        new Phaser.Math.Vector2(850, 390)
    ], true);

    mountains.fillPoints([
        new Phaser.Math.Vector2(650, 390),
        new Phaser.Math.Vector2(950, 165),
        new Phaser.Math.Vector2(1280, 390)
    ], true);

    // Picos iluminados
    mountains.fillStyle(0xc5d5c9, 1);

    mountains.fillPoints([
        new Phaser.Math.Vector2(470, 183),
        new Phaser.Math.Vector2(550, 100),
        new Phaser.Math.Vector2(625, 183),
        new Phaser.Math.Vector2(570, 165),
        new Phaser.Math.Vector2(550, 183)
    ], true);

    // Colinas
    scene.add.ellipse(
        300, 470, 950, 260, 0x557e55
    );

    scene.add.ellipse(
        1000, 475, 1000, 300, 0x426b49
    );

    // Caminho de terra
    const path = scene.add.graphics();

    path.fillStyle(0x9a8058, 1);

    path.fillPoints([
        new Phaser.Math.Vector2(480, 720),
        new Phaser.Math.Vector2(590, 520),
        new Phaser.Math.Vector2(700, 520),
        new Phaser.Math.Vector2(900, 720)
    ], true);

    // Painel discreto para o menu
    scene.add.rectangle(
        980, 360, 470, 680, 0x10211f, 0.45
    ).setStrokeStyle(2, 0x9eaa80, 0.35);
}

    private createClouds(): void {
        const scene = this.scene;

        const cloudPositions = [
            { x: 100, y: 100, scale: 1 },
            { x: 450, y: 190, scale: 0.7 },
            { x: 750, y: 85, scale: 1.2 }
        ];

        cloudPositions.forEach(position => {
            const cloud = scene.add.container(
                position.x,
                position.y
            );

            const color = 0xe5eee7;

            cloud.add([
                scene.add.rectangle(-35, 0, 70, 20, color),
                scene.add.rectangle(0, -10, 65, 25, color),
                scene.add.rectangle(35, 0, 55, 20, color),
                scene.add.rectangle(0, 10, 115, 15, color)
            ]);

            cloud.setScale(position.scale);
            cloud.setAlpha(0.75);

            scene.tweens.add({
                targets: cloud,
                x: 1450,
                duration: 65000,
                repeat: -1
            });
        });
    }

    private createForest(): void {
        const scene = this.scene;

        const treePositions = [
            20, 100, 180, 280, 390,
            500, 650, 760, 850, 1130,
            1200, 1270
        ];

        treePositions.forEach((x, index) => {
            const y = 470 + (index % 3) * 15;
            const size = 0.8 + (index % 3) * 0.15;

            // Tronco
            scene.add.rectangle(
                x,
                y + 65,
                24 * size,
                100 * size,
                0x60462e
            );

            // Copa da árvore
            scene.add.triangle(
                x,
                y - 5,
                -65 * size,
                70 * size,
                65 * size,
                70 * size,
                0x254e3b
            );

            scene.add.triangle(
                x,
                y - 55,
                -50 * size,
                65 * size,
                50 * size,
                65 * size,
                0x356748
            );

            scene.add.triangle(
                x,
                y - 95,
                -32 * size,
                55 * size,
                32 * size,
                55 * size,
                0x467c50
            );
        });

        // Vegetação próxima
        scene.add.rectangle(
            640, 690, 1280, 60, 0x31563b
        );
    }

    private createParticles(): void {
        const scene = this.scene;

        for (let i = 0; i < 22; i++) {
            const x = Phaser.Math.Between(20, 1250);
            const y = Phaser.Math.Between(250, 680);

            const particle = scene.add.circle(
                x,
                y,
                Phaser.Math.Between(2, 4),
                0xffe8a1
            );

            particle.setAlpha(0.2);

            scene.tweens.add({
                targets: particle,
                y: y - Phaser.Math.Between(20, 65),
                alpha: 0.9,
                duration: Phaser.Math.Between(1400, 2800),
                yoyo: true,
                repeat: -1,
                delay: Phaser.Math.Between(0, 2000)
            });
        }
    }

    private createMenu(actions: MenuActions): void {
        const scene = this.scene;

        // Título
        scene.add.text(980, 145, 'MYTHRA', {
            fontFamily: 'Georgia',
            fontSize: '76px',
            fontStyle: 'bold',
            color: '#f0dfb5',
            stroke: '#243b32',
            strokeThickness: 8
        }).setOrigin(0.5);

        scene.add.text(980, 205, 'UMA JORNADA COMEÇA AQUI', {
            fontFamily: 'Georgia',
            fontSize: '16px',
            color: '#d3d9bd',
            letterSpacing: 4
        }).setOrigin(0.5);

        // Botões
        const buttons = [
            { label: 'ENTRAR', action: actions.onEnter },
            { label: 'CONFIGURAÇÕES', action: actions.onSettings },
            { label: 'CRÉDITOS', action: actions.onCredits },
            { label: 'REDES SOCIAIS', action: actions.onSocial },
            { label: 'SAIR', action: actions.onExit }
        ];

        buttons.forEach((button, index) => {
            new MenuButton(
                scene,
                980,
                300 + index * 72,
                button.label,
                button.action
            );
        });
    }
}
