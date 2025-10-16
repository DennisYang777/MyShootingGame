// 遊戲場景類別
class GameScene extends BaseScene {
    constructor() {
        super();
        this.player = {
            x: canvas.width / 2 - 25,
            y: canvas.height - 80,
            width: 50,
            height: 40,
            baseSpeed: 5,
            speed: 5,
            fireRate: 10,
            maxHealth: 3,
            health: 3,
            color: '#00ff00', // 將由主題系統動態更新
            primaryColor: '#00ff00',
            secondaryColor: '#ffffff',
            accentColor: '#ffff00',
            shooting: false,
            shootCooldown: 0,
            // 角色特殊能力
            hasSpecialShot: false,
            shieldBonus: 0,
            speedBonus: 0
        };
        
        this.bullets = [];
        this.enemies = [];
        this.particles = [];
        this.stars = [];
        
        this.enemySpawnTimer = 0;
        this.enemySpawnRate = 60;
        this.gameRunning = true;
        
        // 初始化玩家的強化道具相關屬性
        this.player.hasSpreadShot = false;
        this.player.spreadBulletCount = 1;
        this.player.spreadAngle = 0;
        this.player.hasShield = false;
        this.player.shieldHits = 0;
        this.player.hasHomingShot = false;
        this.player.homingStrength = 0;
        this.player.hasPiercingShot = false;
        this.player.maxPiercing = 0;
        
        this.initStars();
    }
    
    enter() {
        this.gameRunning = true;
        // 重置遊戲狀態但保留分數和生命（如果從其他場景返回）
        this.updateUI();
        
        // 應用當前主題的顏色配置
        this.applyThemeColors();
        
        // 應用當前角色的屬性
        this.applyCharacterStats();
        
        // 重置強化道具系統
        powerUpSystem.clearAllPowerUps();
        
        // 清除道具通知
        powerUpUIManager.clearNotifications();
    }
    
    applyThemeColors() {
        const theme = themeSystem.getCurrentTheme();
        if (theme) {
            // 更新玩家顏色
            this.player.color = theme.colors.player;
            
            this.starColor = theme.colors.stars;
        }
    }
    
    applyCharacterStats() {
        // 應用當前角色的屬性到玩家物件
        const success = characterSystem.applyCharacterStats(this.player);
        if (success) {
            // 更新射擊冷卻時間基於角色的射擊速度
            this.player.maxShootCooldown = Math.max(1, 15 - this.player.fireRate);
            
            // 重置玩家生命值為角色的最大生命值
            this.sceneManager.gameState.lives = this.player.maxHealth;
            this.updateUI();
            

        }
    }
    
    exit() {
        // 清理場景資源以防止記憶體洩漏
        this.bullets = [];
        this.enemies = [];
        this.particles = [];
        
        // 清理強化道具系統
        powerUpSystem.clearAllPowerUps();
        
        // 清理道具通知
        powerUpUIManager.clearNotifications();
        
        // 清理主題視覺效果
        themeVisualEffects.cleanup();
    }
    
    update() {
        if (!this.gameRunning) return;
        
        this.updatePlayer();
        this.updateBullets();
        this.updateEnemies();
        this.updateParticles();
        this.spawnEnemies();
        this.checkCollisions();
        
        // 更新強化道具系統
        powerUpSystem.update();
        
        powerUpUIManager.update();
        
        // 更新主題視覺效果
        themeVisualEffects.update();
    }
    
    draw() {
        // 清除畫布
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 繪製主題背景
        this.drawThemedBackground();
        
        // 繪製主題背景粒子
        themeVisualEffects.drawBackgroundParticles();
        
        // 繪製星空背景
        this.drawStars();
        
        // 繪製遊戲物件
        this.drawPlayer();
        this.bullets.forEach(bullet => bullet.draw());
        this.enemies.forEach(enemy => enemy.draw());
        this.particles.forEach(particle => particle.draw());
        
        // 繪製強化道具
        powerUpSystem.draw();
        
        powerUpUIManager.draw();
        
        // 繪製主題螢幕效果
        themeVisualEffects.drawScreenEffects();
        
        // 繪製主題過渡效果
        themeVisualEffects.drawTransitionEffect();
    }
    
    drawThemedBackground() {
        const theme = themeSystem.getCurrentTheme();
        if (theme && theme.colors.backgroundGradient) {
            // 繪製主題漸層背景
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, theme.colors.backgroundGradient.start);
            gradient.addColorStop(1, theme.colors.backgroundGradient.end);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else if (theme) {
            // 繪製純色背景
            ctx.fillStyle = theme.colors.background;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else {
            // 預設背景
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    handleInput(event) {
        if (event.type === 'keydown') {
            this.sceneManager.gameState.keys[event.code] = true;
        } else if (event.type === 'keyup') {
            this.sceneManager.gameState.keys[event.code] = false;
        }
    }
    
    updatePlayer() {
        const keys = this.sceneManager.gameState.keys;
        
        // 移動控制
        if ((keys['KeyA'] || keys['ArrowLeft']) && this.player.x > 0) {
            this.player.x -= this.player.speed;
        }
        if ((keys['KeyD'] || keys['ArrowRight']) && this.player.x < canvas.width - this.player.width) {
            this.player.x += this.player.speed;
        }
        if ((keys['KeyW'] || keys['ArrowUp']) && this.player.y > 0) {
            this.player.y -= this.player.speed;
        }
        if ((keys['KeyS'] || keys['ArrowDown']) && this.player.y < canvas.height - this.player.height) {
            this.player.y += this.player.speed;
        }
        
        // 射擊控制
        if (keys['Space']) {
            if (!this.player.shooting || this.player.shootCooldown <= 0) {
                const theme = themeSystem.getCurrentTheme();
                const bulletColor = theme ? theme.colors.bullet : '#ffff00';
                
                this.createPlayerBullets(bulletColor);
                
                this.player.shooting = true;
                this.player.shootCooldown = this.player.maxShootCooldown || 10;
            }
        } else {
            this.player.shooting = false;
        }
        
        if (this.player.shootCooldown > 0) {
            this.player.shootCooldown--;
        }
    }
    
    createPlayerBullets(bulletColor) {
        const centerX = this.player.x + this.player.width/2;
        const centerY = this.player.y;
        
        // 檢查是否有散彈射擊效果
        if (this.player.hasSpreadShot) {
            const bulletCount = this.player.spreadBulletCount || 5;
            const spreadAngle = this.player.spreadAngle || 30;
            const angleStep = spreadAngle / (bulletCount - 1);
            const startAngle = -spreadAngle / 2;
            
            for (let i = 0; i < bulletCount; i++) {
                const angle = startAngle + (angleStep * i);
                const radians = (angle * Math.PI) / 180;
                
                const bullet = new Bullet(centerX - 2, centerY, -1, bulletColor);
                bullet.vx = Math.sin(radians) * 3; // 水平速度分量
                bullet.vy = -8 + Math.cos(radians) * 2; // 垂直速度分量（主要向上）
                
                // 應用其他強化效果
                this.applyBulletEffects(bullet);
                
                this.bullets.push(bullet);
            }
        } else if (this.player.hasSpecialShot) {
            // 角色特殊射擊：發射三發子彈
            const bullets = [
                new Bullet(centerX - 2, centerY, -1, bulletColor),
                new Bullet(centerX - 8, centerY, -1, bulletColor),
                new Bullet(centerX + 4, centerY, -1, bulletColor)
            ];
            
            bullets.forEach(bullet => {
                this.applyBulletEffects(bullet);
                this.bullets.push(bullet);
            });
        } else {
            // 普通射擊
            const bullet = new Bullet(centerX - 2, centerY, -1, bulletColor);
            this.applyBulletEffects(bullet);
            this.bullets.push(bullet);
        }
    }
    
    applyBulletEffects(bullet) {
        // 應用追蹤效果
        if (this.player.hasHomingShot) {
            bullet.isHoming = true;
            bullet.homingStrength = this.player.homingStrength || 0.1;
        }
        
        // 應用穿透效果
        if (this.player.hasPiercingShot) {
            bullet.isPiercing = true;
            bullet.piercingCount = 0;
            bullet.maxPiercing = this.player.maxPiercing || 3;
        }
    }
    
    updateBullets() {
        // 效能優化：限制子彈數量和清理離屏子彈
        const maxBullets = 100; // 最大子彈數量
        if (this.bullets.length > maxBullets) {
            this.bullets = this.bullets.slice(-maxBullets);
        }
        
        this.bullets = this.bullets.filter(bullet => {
            bullet.update();
            
            // 更積極的離屏檢測
            const margin = 50;
            return !(bullet.x < -margin || bullet.x > canvas.width + margin || 
                    bullet.y < -margin || bullet.y > canvas.height + margin);
        });
    }
    
    updateEnemies() {
        // 獲取時間減緩效果
        const timeSlowMultiplier = powerUpSystem.getTimeSlowMultiplier();
        
        this.enemies = this.enemies.filter(enemy => {
            // 應用時間減緩效果到敵人移動
            enemy.update(timeSlowMultiplier);
            
            // 敵人射擊邏輯（也受時間減緩影響）
            enemy.shootTimer -= timeSlowMultiplier;
            if (enemy.shootTimer <= 0 && Math.random() < 0.02 * timeSlowMultiplier) {
                const theme = themeSystem.getCurrentTheme();
                const enemyBulletColor = theme ? theme.colors.enemyBullet : '#ff0000';
                this.bullets.push(new Bullet(enemy.x + enemy.width/2, enemy.y + enemy.height, 1, enemyBulletColor));
                enemy.shootTimer = 60 + Math.random() * 60;
            }
            
            // 保留未死亡且未離開螢幕的敵人
            return !enemy.isOffScreen() && !enemy.isDead();
        });
    }
    
    updateParticles() {
        // 效能優化：限制粒子數量
        const maxParticles = settingsManager.getSetting('maxParticles');
        if (this.particles.length > maxParticles) {
            // 移除最舊的粒子
            this.particles = this.particles.slice(-maxParticles);
        }
        
        this.particles = this.particles.filter(particle => {
            particle.update();
            return !particle.isDead();
        });
    }
    
    spawnEnemies() {
        this.enemySpawnTimer++;
        if (this.enemySpawnTimer >= this.enemySpawnRate) {
            this.enemies.push(new Enemy());
            this.enemySpawnTimer = 0;
            
            // 隨著時間增加難度
            if (this.enemySpawnRate > 20) {
                this.enemySpawnRate -= 0.5;
            }
        }
    }
    
    checkCollisions() {
        // 強化道具與玩家的碰撞檢測
        powerUpSystem.checkCollisions(this.player);
        
        // 玩家子彈打中敵人
        this.bullets.forEach((bullet, bulletIndex) => {
            if (bullet.vy < 0 || bullet.speed < 0) { // 玩家子彈
                let bulletRemoved = false;
                
                this.enemies.forEach((enemy, enemyIndex) => {
                    if (checkCollision(bullet, enemy) && !bulletRemoved) {
                        // 對敵人造成傷害
                        enemy.takeDamage(1);
                        
                        // 檢查是否為穿透子彈
                        if (bullet.isPiercing && bullet.piercingCount < bullet.maxPiercing) {
                            bullet.piercingCount++;
                            // 穿透子彈不會被移除，繼續飛行
                        } else {
                            // 普通子彈或穿透次數用完，移除子彈
                            this.bullets.splice(bulletIndex, 1);
                            bulletRemoved = true;
                        }
                        
                        // 檢查敵人是否死亡
                        if (enemy.isDead()) {
                            // 移除敵人
                            this.enemies.splice(enemyIndex, 1);
                            
                            // 增加分數
                            this.sceneManager.gameState.score += 10;
                            this.updateUI();
                            
                            // 創建爆炸效果
                            const theme = themeSystem.getCurrentTheme();
                            const explosionColor = theme ? theme.colors.explosion : '#ff8800';
                            this.createExplosion(enemy.x + enemy.width/2, enemy.y + enemy.height/2, explosionColor);
                        } else {
                            // 敵人受傷但未死亡，增加少量分數
                            this.sceneManager.gameState.score += 2;
                            this.updateUI();
                            
                            // 創建小型傷害效果
                            const theme = themeSystem.getCurrentTheme();
                            const damageColor = theme ? theme.colors.playerExplosion : '#ff4444';
                            this.createDamageEffect(enemy.x + enemy.width/2, enemy.y + enemy.height/2, damageColor);
                        }
                    }
                });
            }
        });
        
        // 敵人子彈打中玩家
        this.bullets.forEach((bullet, bulletIndex) => {
            if (bullet.vy > 0 || bullet.speed > 0) { // 敵人子彈
                if (checkCollision(bullet, this.player)) {
                    this.bullets.splice(bulletIndex, 1);
                    
                    // 檢查護盾是否能吸收傷害
                    if (!powerUpSystem.damageShield(this.player)) {
                        // 護盾沒有吸收傷害，玩家受傷
                        this.sceneManager.gameState.lives--;
                        this.updateUI();
                        
                        // 創建爆炸效果
                        const theme = themeSystem.getCurrentTheme();
                        const playerExplosionColor = theme ? theme.colors.playerExplosion : '#ff0000';
                        this.createExplosion(this.player.x + this.player.width/2, this.player.y + this.player.height/2, playerExplosionColor);
                        
                        if (this.sceneManager.gameState.lives <= 0) {
                            this.endGame();
                        }
                    } else {
                        // 護盾吸收了傷害，創建護盾效果
                        this.createShieldEffect(this.player.x + this.player.width/2, this.player.y + this.player.height/2);
                    }
                }
            }
        });
        
        // 敵人撞到玩家
        this.enemies.forEach((enemy, enemyIndex) => {
            if (checkCollision(enemy, this.player)) {
                this.enemies.splice(enemyIndex, 1);
                
                // 檢查護盾是否能吸收傷害
                if (!powerUpSystem.damageShield(this.player)) {
                    // 護盾沒有吸收傷害，玩家受傷
                    this.sceneManager.gameState.lives--;
                    this.updateUI();
                    
                    // 創建爆炸效果
                    const theme = themeSystem.getCurrentTheme();
                    const explosionColor = theme ? theme.colors.explosion : '#ff8800';
                    const playerExplosionColor = theme ? theme.colors.playerExplosion : '#ff0000';
                    this.createExplosion(enemy.x + enemy.width/2, enemy.y + enemy.height/2, explosionColor);
                    this.createExplosion(this.player.x + this.player.width/2, this.player.y + this.player.height/2, playerExplosionColor);
                    
                    if (this.sceneManager.gameState.lives <= 0) {
                        this.endGame();
                    }
                } else {
                    // 護盾吸收了傷害
                    const theme = themeSystem.getCurrentTheme();
                    const explosionColor = theme ? theme.colors.explosion : '#ff8800';
                    this.createExplosion(enemy.x + enemy.width/2, enemy.y + enemy.height/2, explosionColor);
                    this.createShieldEffect(this.player.x + this.player.width/2, this.player.y + this.player.height/2);
                }
            }
        });
    }
    
    createExplosion(x, y, color = '#ffff00') {
        // 使用主題特定的爆炸效果
        const themedParticles = themeVisualEffects.createThemedExplosion(x, y, 'normal');
        if (themedParticles.length > 0) {
            this.particles.push(...themedParticles);
        } else {
            // 回退到預設爆炸效果
            for (let i = 0; i < 10; i++) {
                this.particles.push(new Particle(x, y, color));
            }
        }
    }
    
    createDamageEffect(x, y, color = '#ff4444') {
        // 使用主題特定的傷害效果
        const themedParticles = themeVisualEffects.createThemedExplosion(x, y, 'damage');
        if (themedParticles.length > 0) {
            // 減少粒子數量以創建較小的效果
            const reducedParticles = themedParticles.slice(0, 5);
            this.particles.push(...reducedParticles);
        } else {
            // 回退到預設傷害效果
            for (let i = 0; i < 5; i++) {
                this.particles.push(new Particle(x, y, color));
            }
        }
    }
    
    createShieldEffect(x, y) {
        // 創建護盾吸收傷害的視覺效果
        const shieldColor = '#4444ff';
        for (let i = 0; i < 12; i++) {
            const angle = (i / 12) * Math.PI * 2;
            const particle = new Particle(x, y, shieldColor);
            particle.vx = Math.cos(angle) * 4;
            particle.vy = Math.sin(angle) * 4;
            particle.life = 20;
            particle.maxLife = 20;
            this.particles.push(particle);
        }
    }
    
    drawPlayer() {
        const theme = themeSystem.getCurrentTheme();
        const character = characterSystem.getCurrentCharacter();
        
        // 使用角色的主要顏色作為主體顏色
        ctx.fillStyle = this.player.primaryColor || this.player.color;
        ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);
        
        // 繪製角色特定的飛船細節
        if (character) {
            this.drawCharacterDetails(character);
        } else if (theme) {
            // 回退到主題顏色
            this.drawDefaultDetails(theme);
        } else {
            // 預設細節顏色
            this.drawFallbackDetails();
        }
        
        // 繪製護盾效果（如果角色有護盾加成或啟用了護盾道具）
        if (this.player.shieldBonus > 0 || this.player.hasShield) {
            this.drawShieldEffect();
        }
    }
    
    drawCharacterDetails(character) {
        const colors = character.colors;
        
        // 駕駛艙（使用角色的次要顏色）
        ctx.fillStyle = colors.secondary;
        ctx.fillRect(this.player.x + 20, this.player.y + 5, 10, 5);
        
        // 引擎（使用角色的強調色）
        ctx.fillStyle = colors.accent;
        ctx.fillRect(this.player.x + 10, this.player.y + 30, 10, 8);
        ctx.fillRect(this.player.x + 30, this.player.y + 30, 10, 8);
        
        // 角色特殊標記
        if (character.abilities.hasSpecialShot) {
            // 特殊武器指示器
            ctx.fillStyle = colors.accent;
            ctx.fillRect(this.player.x + 5, this.player.y + 15, 3, 10);
            ctx.fillRect(this.player.x + 42, this.player.y + 15, 3, 10);
        }
        
        // 速度加成指示器
        if (character.abilities.speedBonus > 0) {
            ctx.fillStyle = colors.secondary;
            for (let i = 0; i < character.abilities.speedBonus; i++) {
                ctx.fillRect(this.player.x + 15 + i * 5, this.player.y + 35, 3, 3);
                ctx.fillRect(this.player.x + 32 + i * 5, this.player.y + 35, 3, 3);
            }
        }
    }
    
    drawDefaultDetails(theme) {
        // 駕駛艙
        ctx.fillStyle = theme.colors.playerAccent;
        ctx.fillRect(this.player.x + 20, this.player.y + 5, 10, 5);
        
        // 引擎
        ctx.fillStyle = theme.colors.uiAccent;
        ctx.fillRect(this.player.x + 10, this.player.y + 30, 10, 8);
        ctx.fillRect(this.player.x + 30, this.player.y + 30, 10, 8);
    }
    
    drawFallbackDetails() {
        // 預設細節顏色
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(this.player.x + 20, this.player.y + 5, 10, 5);
        ctx.fillStyle = '#0000ff';
        ctx.fillRect(this.player.x + 10, this.player.y + 30, 10, 8);
        ctx.fillRect(this.player.x + 30, this.player.y + 30, 10, 8);
    }
    
    drawShieldEffect() {
        // 繪製護盾光環效果
        const time = Date.now() * 0.01;
        const alpha = 0.3 + 0.2 * Math.sin(time);
        
        ctx.globalAlpha = alpha;
        
        // 如果有護盾道具，使用藍色；否則使用角色顏色
        if (this.player.hasShield) {
            ctx.strokeStyle = '#4444ff';
            // 根據護盾剩餘次數調整透明度
            const shieldAlpha = this.player.shieldHits > 0 ? (this.player.shieldHits / 3) * 0.8 + 0.2 : 0.2;
            ctx.globalAlpha = shieldAlpha * alpha;
        } else {
            ctx.strokeStyle = this.player.accentColor || '#00ffff';
        }
        
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(
            this.player.x + this.player.width / 2,
            this.player.y + this.player.height / 2,
            this.player.width / 2 + 8,
            0,
            Math.PI * 2
        );
        ctx.stroke();
        
        // 如果有護盾道具，繪製額外的護盾指示器
        if (this.player.hasShield && this.player.shieldHits > 0) {
            ctx.strokeStyle = '#8888ff';
            ctx.lineWidth = 1;
            for (let i = 0; i < this.player.shieldHits; i++) {
                const radius = this.player.width / 2 + 12 + i * 4;
                ctx.beginPath();
                ctx.arc(
                    this.player.x + this.player.width / 2,
                    this.player.y + this.player.height / 2,
                    radius,
                    0,
                    Math.PI * 2
                );
                ctx.stroke();
            }
        }
        
        ctx.globalAlpha = 1;
    }
    
    initStars() {
        this.stars = [];
        for (let i = 0; i < 100; i++) {
            this.stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2,
                speed: Math.random() * 2 + 1
            });
        }
    }
    
    drawStars() {
        const theme = themeSystem.getCurrentTheme();
        const starColor = theme ? theme.colors.stars : '#ffffff';
        
        ctx.fillStyle = starColor;
        this.stars.forEach(star => {
            ctx.globalAlpha = Math.random() * 0.8 + 0.2;
            ctx.fillRect(star.x, star.y, star.size, star.size);
            
            // 移動星星
            star.y += star.speed;
            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
        });
        ctx.globalAlpha = 1;
    }
    
    updateUI() {
        scoreElement.textContent = this.sceneManager.gameState.score;
        livesElement.textContent = this.sceneManager.gameState.lives;
    }
    

    
    endGame() {
        this.gameRunning = false;
        finalScoreElement.textContent = this.sceneManager.gameState.score;
        gameOverElement.style.display = 'block';
    }
    
    restart() {
        this.sceneManager.gameState.score = 0;
        this.sceneManager.gameState.lives = 3;
        this.gameRunning = true;
        
        this.player.x = canvas.width / 2 - 25;
        this.player.y = canvas.height - 80;
        
        this.bullets = [];
        this.enemies = [];
        this.particles = [];
        
        this.enemySpawnTimer = 0;
        this.enemySpawnRate = 60;
        
        // 重置強化道具系統
        powerUpSystem.clearAllPowerUps();
        
        // 清除道具通知
        powerUpUIManager.clearNotifications();
        
        // 重置玩家強化道具屬性
        this.player.hasSpreadShot = false;
        this.player.spreadBulletCount = 1;
        this.player.spreadAngle = 0;
        this.player.hasShield = false;
        this.player.shieldHits = 0;
        this.player.hasHomingShot = false;
        this.player.homingStrength = 0;
        this.player.hasPiercingShot = false;
        this.player.maxPiercing = 0;
        
        // 重新應用角色屬性
        this.applyCharacterStats();
        
        this.updateUI();
        gameOverElement.style.display = 'none';
    }
}