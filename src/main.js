import Phaser from 'phaser';
import GameScene from './scenes/GameScene';
import './styles/main.css';
/* Cia eis configas phaser 4 tai kol kas kol kas */
const config = {
    type: Phaser.AUTO,
    width: 960,
    height: 640,
    parent: 'game',
    backgroundColor: '#11131a', /* Tiktok rekomendacija naudoti sita */
    scene: [GameScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    }
}
new Phaser.Game(config);