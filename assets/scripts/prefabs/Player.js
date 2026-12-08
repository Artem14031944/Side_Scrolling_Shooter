class Player extends Enemy {
  constructor(scene) {
    super({
      scene, 
      x: 150, 
      y: config.height / 2, 
      texture: 'dragon', 
      frame: 'dragon1',
      velocity: 500,
      bullet: {
        delay: 500,
        texture: 'fire',
        velocity: 750,
      },
      origin: { 
        x: 1, 
        y: 0.5 
      },
    });

    const frames = this.scene.anims.generateFrameNames('dragon', {
      prefix: 'dragon',
      start: 1,
      end: 6,
    });

    this.scene.anims.create({
      key: 'fly',
      frames,
      frameRate: 10,
      repeat: -1,
    });

    this.play('fly');
  }

  isDead() {
    return false;
  }

  setAlive(status) {
    if (!status && this.scene.playerLives > 0) {
      return;
    }
    
    super.setAlive(status);
  }

move() {
    this.body.setVelocity(0);
    
    if (this.scene.cursors.left.isDown) {    
      this.body.setVelocityX(-this.velocity);
    } else if (this.scene.cursors.right.isDown) {
      this.body.setVelocityX(this.velocity);
    }

    if (this.scene.cursors.up.isDown) {    
      this.body.setVelocityY(-this.velocity);
    } else if (this.scene.cursors.down.isDown) {    
      this.body.setVelocityY(this.velocity);
    }

    const halfWidth = this.width / 2 + 70;
    const halfHeight = this.height / 2;

    if (this.x - halfWidth < 0) {
      this.x = halfWidth;
      this.body.setVelocityX(0);
    }
    if (this.x + halfWidth > config.width) {
      this.x = config.width - halfWidth;
      this.body.setVelocityX(0);
    }
    if (this.y - halfHeight < 0) {
      this.y = halfHeight;
      this.body.setVelocityY(0);
    }
    if (this.y + halfHeight > config.height) {
      this.y = config.height - halfHeight;
      this.body.setVelocityY(0);
    }
  }
}