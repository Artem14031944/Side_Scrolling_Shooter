const config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  scene: [
    BootScene, 
    PreloadScene,
    StartScene,
    GameScene,
  ],
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
    },
  },
};

const waves = [
  { count: 10, delay: 2000 },
  { count: 15, delay: 2000 },
  { count: 20, delay: 2000 },
  { count: 25, delay: 2000 },
  { count: 30, delay: 2000 },
];

const enemyTypes = [
  { hp: 1, score: 1, frame: 'enemy1' },
  { hp: 2, score: 2, frame: 'enemy2' },
  { hp: 3, score: 3, frame: 'enemy3' },
  { hp: 4, score: 4, frame: 'enemy4' },
];


const game = new Phaser.Game(config);