class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  init() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.score = 0;
    this.playerLives = 3;
    this.isPaused = false;
    this.isPlayerInvulnerable = false;
  }

  create() {
    this.createBackground();

    if (!this.sounds) {
      this.createSounds();
    }
 
    this.player = new Player(this);
    this.enemies = new Enemies(this);
    this.createCompleteEvents();
    this.addOverlap();
    this.createText();
    this.createWaveStats();
    
    this.input.on('pointerdown', this.onScreenClick, this);
  }

  createText() {
    const styleText = {
      font: '40px CurseCasual',
      fill: '#ffffff',
    }

    this.scoreText = this.add.text(50, 50, 'Score: 0', styleText);
    this.livesText = this.add.text(50, 100, 'Lives: 3', styleText);
    this.currentWaveText = this.add.text(50, 150, 'Wave: 1', styleText);
  }

  createWaveStats() {
    this.waveStatsContainer = this.add.container(config.width / 2, config.height / 2);
    
    const bg = this.add.graphics();
    bg.fillStyle(0x000000, 0.7);
    bg.fillRect(-300, -150, 600, 300);
    
    this.waveTitle = this.add.text(0, -100, '', {
      font: '50px CurseCasual',
      fill: '#ffff00',
    }).setOrigin(0.5);
    
    this.waveScoreText = this.add.text(0, -30, '', {
      font: '36px CurseCasual',
      fill: '#ffffff',
    }).setOrigin(0.5);
    
    this.waveKilledText = this.add.text(0, 30, '', {
      font: '36px CurseCasual',
      fill: '#ffffff',
    }).setOrigin(0.5);
    
    this.continueText = this.add.text(0, 100, 'Click to continue', {
      font: '30px CurseCasual',
      fill: '#00ff00',
    }).setOrigin(0.5);
    
    this.waveStatsContainer.add([bg, this.waveTitle, this.waveScoreText, this.waveKilledText, this.continueText]);
    this.waveStatsContainer.setVisible(false);
  }

  showWaveStats() {
    const completedWave = this.enemies.currentWave + 1;
    const waveScore = this.score;
    const waveKilled = this.enemies.waveEnemiesCount;
    
    this.waveTitle.setText(`Wave ${completedWave} Complete!`);
    this.waveScoreText.setText(`Score: ${waveScore}`);
    this.waveKilledText.setText(`Enemies Killed: ${waveKilled}`);
    
    this.waveStatsContainer.setVisible(true);
    this.isPaused = true;
    
    this.physics.pause();
  }

  hideWaveStats() {
    this.waveStatsContainer.setVisible(false);
    this.isPaused = false;
    
    this.physics.resume();
    
    const nextWave = this.enemies.currentWave + 1;
    this.currentWaveText.setText(`Wave: ${nextWave}`);
  }

  onScreenClick() {
    if (this.isPaused) {
      this.hideWaveStats();
      this.enemies.startNextWave();
    }
  }

  createSounds() {
    this.sounds = {
      boom: this.sound.add('boom', { volume: 0.1 }),
      theme: this.sound.add('theme', { volume: 0.2, loop: true }),
    };

    this.sounds.theme.play();
  }

  addOverlap() {
    this.physics.add.overlap(this.player.fires, this.enemies, this.onPlayerFireHitEnemy, undefined, this);
    this.physics.add.overlap(this.enemies.fires, this.player, this.onEnemyFireHitPlayer, undefined, this);
    this.physics.add.overlap(this.player, this.enemies, this.onPlayerHitEnemy, undefined, this);
  }

  onPlayerFireHitEnemy(fire, enemy) {
    fire.setAlive(false);
    
    const scoreValue = enemy.scoreValue;
    const x = enemy.x;
    const y = enemy.y;
    const wasAlive = enemy.active;
    
    enemy.takeDamage(1);
    
    if (wasAlive && !enemy.active) {
      this.score += scoreValue;
      this.scoreText.setText(`Score: ${this.score}`);
      Boom.generate(this, x, y);
      this.sounds.boom.play();
    }
  }

onEnemyFireHitPlayer(fire, player) {
  fire.setAlive(false);
  
  if (!this.isPlayerInvulnerable) {
    this.damagePlayer();
  } else {
  }
}

damagePlayer() {
  this.isPlayerInvulnerable = true;
  
  this.playerLives--;
  
  this.livesText.setText(`Lives: ${this.playerLives}`);
  this.playerBlink();
  
  if (this.playerLives <= 0) {
    this.player.setAlive(false);
  } else {
    this.time.delayedCall(2000, () => {
      this.isPlayerInvulnerable = false;
    });
  }
}

  playerBlink() {
    if (this.playerBlinkTween) {
      this.playerBlinkTween.stop();
    }

    this.playerBlinkTween = this.tweens.add({
      targets: this.player,
      alpha: 0.3,
      duration: 100,
      yoyo: true,
      repeat: 5,
      ease: 'Linear',
      onComplete: () => {
        this.player.alpha = 1;
      }
    });
  }

  createCompleteEvents() {
    this.player.once('killed', this.onComplete, this);
    this.events.once('all-waves-complete', this.onComplete, this);
  }

  onComplete() {
    this.scene.start('Start', {
      score: this.score,
      completed: this.player.active,
    });
  }

  update() {
    if (!this.isPaused && this.player.active) {
      this.player.move();
      this.bg.tilePositionX += 0.5;
      
      if (this.enemies.checkAllEnemiesGone()) {
        this.showWaveStats();
      }
    }
  }

  createBackground() {
    this.bg = this.add.tileSprite(0, 0, config.width, config.height, 'bg').setOrigin(0);
  }
}