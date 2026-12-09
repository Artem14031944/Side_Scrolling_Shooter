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
    this.add.graphics()
      .fillStyle(0x000000, 0.5)
      .fillRoundedRect(config.width / 2 - 200, config.height / 2 - 200, 400, 400);

    const textTitle = data.completed ? 'You Win!' : 'Game Over';
    const textMessage = data.completed 
      ? 'Congratulations! You defeated all enemies!' 
      : 'Better luck next time!';
    const textScore = `Score: ${data.score}`;
    
    const textStyle = {
      font: '40px CurseCasual',
      fill: '#ffffff',
    };

    const messageStyle = {
      font: '24px CurseCasual',
      fill: data.completed ? '#00ff00' : '#ff4444',
    };

    this.add.text(config.width / 2, 220, textTitle, textStyle).setOrigin(0.5);
    this.add.text(config.width / 2, 290, textMessage, messageStyle).setOrigin(0.5);
    this.add.text(config.width / 2, 360, textScore, textStyle).setOrigin(0.5);
  }
}