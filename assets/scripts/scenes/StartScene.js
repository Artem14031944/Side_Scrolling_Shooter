class StartScene extends Phaser.Scene {
  constructor() {
    super('Start');
  }

  create(data) {
    this.createBackground();

    if (data.score !== undefined) {
      this.createStats(data);
    }

    this.createText();
    this.setEvents();
  }

  createBackground() {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  createText() {
    this.text = this.add.text(config.width / 2, 500, 'Tap to start', {
      font: '40px CurseCasual',
      fill: '#ffffff',
    });
    this.text.setOrigin(0.5);
  }

  setEvents() {
    this.input.on('pointerdown', () => {
      this.scene.start('Game');
    });
  }

  createStats(data) {
    const graphics = this.add.graphics();
    graphics.fillStyle(0x000000, 0.5);
    graphics.fillRect(config.width / 2 - 200, config.height / 2 - 200, 400, 400);
  }
}