export default class GameScene extends Phaser.Scene {
    create() {
        this.createDungeon();
        this.createControls();
        this.createPlayer();

        this.add.text(20, 45, 'WASD / ARROWS - MOVE', {
           color: '#b4bbc2',
           fontSize: '12px',
        });

        this.add.text(20, 15, 'ROGUELIKE GAME', {
            fontSize: '22px',
            fontStyle: 'normal',
            color: '#f4dbdb'
        });

        this.add.text(20, 605, 'Dungeon Level 1', {
            color: '#e8bc66',
            fontSize: '12px',
        });
    }
    constructor() {
        super('GameScene');
        this.moving = false;
        this.tileSize = 32;
        this.playerPosition = { x:3, y: 3 };
    }
    createDungeon() {
        const size = this.tileSize;
        const g = this.add.graphics();
    }

}