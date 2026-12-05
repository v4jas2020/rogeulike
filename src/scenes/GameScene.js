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
        const rows = 20;
        const cols = 30;

        this.map = [];
        for (let y =0; y < rows; y++) {
            this.map[y] = [];
            for (let x = 0; x < cols; x++) {
                const wall =
                    x === 0 || y === 0 ||
                    x === cols - 1 || y === rows - 1 ||
                    (x === 9 && y >= 4 && y <= 10) ||
                    (x === 17 && y >= 8 && y <= 14) ||
                    (x === 22 && x <= 25 && y === 6);
                this.map[y][x] = Number(wall);
                const px = x * size;
                const py = y * size;

                g.fillStyle(wall ? 0x343744 : 0x222530);
                g.fillRect(px, py, size, size);

            }
        }
    }
    createControls() {
        this.keys = this.input.addKeys({
            up: 'W',
            down: 'S',
            left: "A",
            right: "D",
            /* WASD Valdymas ^ o apacioje su arrow keys bus */
            upArrow: "UP",
            downArrow: "DOWN",
            leftArrow: "LEFT",
            rightArrow: "RIGHT",
        })
    }
    createPlayer() {
        const size = this.tileSize;
        const y = this.playerPosition.y * size / 2;
        const x = this.playerPosition.x * size / 2;

        this.player = this.add.container(x, y,[
            this.add.ellipse(0, 9, 25, 12, 0x000000, 0.35),
            this.add.circle(0, 0, 11, 0x477bbd),
            this.add.circle(0, -5, 7, 0xbfcbdc),
            this.add.rectangle(0, -5, 10, 3, 0x252b37),
            this.add.rectangle(13, 3, 4, 17, 0xe7e9ef)
                .setRotation(-0.5)
        ]);
    }
}