
import Phaser from 'phaser';

export class MenuButton {
    public container: Phaser.GameObjects.Container;

    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        label: string,
        onClick: () => void
    ) {
        const background = scene.add.rectangle(
            0, 0, 310, 54, 0x172b29, 0.92
        );

        background.setStrokeStyle(2, 0xbba77a, 1);

        const text = scene.add.text(0, 0, label, {
            fontFamily: 'Georgia',
            fontSize: '20px',
            color: '#eee4c9',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        this.container = scene.add.container(x, y, [
            background,
            text
        ]);

        this.container.setSize(310, 54);

        this.container.setInteractive(
            new Phaser.Geom.Rectangle(-155, -27, 310, 54),
            Phaser.Geom.Rectangle.Contains
        );

        this.container.on('pointerover', () => {
            background.setFillStyle(0x365448, 1);
            background.setStrokeStyle(2, 0xf1d69a, 1);

            scene.tweens.add({
                targets: this.container,
                scaleX: 1.04,
                scaleY: 1.04,
                duration: 120,
                ease: 'Power2'
            });
        });

        this.container.on('pointerout', () => {
            background.setFillStyle(0x172b29, 0.92);
            background.setStrokeStyle(2, 0xbba77a, 1);

            scene.tweens.add({
                targets: this.container,
                scaleX: 1,
                scaleY: 1,
                duration: 120,
                ease: 'Power2'
            });
        });

        this.container.on('pointerdown', () => {
            onClick();
        });
    }
}
