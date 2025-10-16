// 強化道具系統
class PowerUpSystem {
    constructor() {
        this.powerUps = [];
        this.activePowerUps = new Map(); // 儲存當前啟用的強化效果
        this.spawnTimer = 0;
        this.spawnRate = 300; // 每5秒生成一個道具 (60fps * 5)
        this.maxPowerUps = 3; // 場上最多同時存在的道具數量
        
        // 定義六種強化道具的配置
        this.powerUpDefinitions = {
            RAPID_FIRE: {
                name: '急速射擊',
                description: '射擊速度提升 300%',
                detailedDescription: '大幅提升射擊頻率，讓你能夠快速消滅敵人。射擊冷卻時間減少70%，火力輸出顯著增強。',
                duration: 8000, // 8秒
                icon: '🔥',
                color: '#ff4444',
                glowColor: '#ff8888',
                rarity: 'common', // common, rare, epic
                effect: { 
                    type: 'fireRate',
                    multiplier: 0.3 // 射擊冷卻時間減少到30%
                }
            },
            SPREAD_SHOT: {
                name: '散彈射擊',
                description: '同時發射 5 發子彈',
                detailedDescription: '每次射擊發射5發子彈，呈扇形散開攻擊。適合對付密集的敵人群，大幅提升攻擊覆蓋範圍。',
                duration: 10000, // 10秒
                icon: '💥',
                color: '#ff8800',
                glowColor: '#ffaa44',
                rarity: 'common',
                effect: { 
                    type: 'spreadShot',
                    bulletCount: 5,
                    spreadAngle: 30
                }
            },
            SHIELD: {
                name: '能量護盾',
                description: '免疫 3 次傷害',
                detailedDescription: '產生強力的能量護盾，可以完全吸收3次敵人攻擊。護盾會在太空船周圍形成藍色光環，每次吸收攻擊後會減少一層。',
                duration: -1, // 直到護盾耗盡
                icon: '🛡️',
                color: '#4444ff',
                glowColor: '#8888ff',
                rarity: 'rare',
                effect: { 
                    type: 'shield',
                    shieldHits: 3
                }
            },
            TIME_SLOW: {
                name: '時間減緩',
                description: '敵人移動速度減少 70%',
                detailedDescription: '操控時間流速，讓所有敵人的移動和攻擊速度大幅減緩。給你更多時間來瞄準和閃避，是逆轉戰局的強力道具。',
                duration: 6000, // 6秒
                icon: '⏰',
                color: '#44ff44',
                glowColor: '#88ff88',
                rarity: 'epic',
                effect: { 
                    type: 'timeSlow',
                    enemySpeedMultiplier: 0.3
                }
            },
            MULTI_SHOT: {
                name: '多重鎖定',
                description: '子彈自動追蹤最近的敵人',
                detailedDescription: '啟動智能導引系統，發射的子彈會自動鎖定並追蹤最近的敵人。即使敵人移動也難以逃脫，大幅提升命中率。',
                duration: 12000, // 12秒
                icon: '🎯',
                color: '#ff44ff',
                glowColor: '#ff88ff',
                rarity: 'rare',
                effect: { 
                    type: 'homingShot',
                    homingStrength: 0.1
                }
            },
            PIERCING_SHOT: {
                name: '穿透射擊',
                description: '子彈可穿透多個敵人',
                detailedDescription: '發射高能穿透彈，可以貫穿最多3個敵人造成傷害。對付排成一線的敵人群特別有效，一發子彈消滅多個目標。',
                duration: 15000, // 15秒
                icon: '⚡',
                color: '#44ffff',
                glowColor: '#88ffff',
                rarity: 'rare',
                effect: { 
                    type: 'piercingShot',
                    maxPiercing: 3
                }
            }
        };
        
        this.powerUpTypes = Object.keys(this.powerUpDefinitions);
    }
    
    update() {
        // 更新道具生成計時器
        this.spawnTimer++;
        if (this.spawnTimer >= this.spawnRate && this.powerUps.length < this.maxPowerUps) {
            this.spawnRandomPowerUp();
            this.spawnTimer = 0;
        }
        
        // 更新所有道具
        this.powerUps = this.powerUps.filter(powerUp => {
            powerUp.update();
            return !powerUp.isOffScreen() && !powerUp.isCollected;
        });
        
        // 更新啟用的強化效果
        this.updateActivePowerUps();
    }
    
    spawnRandomPowerUp() {
        const randomType = this.powerUpTypes[Math.floor(Math.random() * this.powerUpTypes.length)];
        const x = Math.random() * (canvas.width - 40);
        const y = -40;
        
        this.powerUps.push(new PowerUp(x, y, randomType, this.powerUpDefinitions[randomType]));
    }
    
    spawnPowerUp(type, x, y) {
        if (this.powerUpDefinitions[type]) {
            this.powerUps.push(new PowerUp(x, y, type, this.powerUpDefinitions[type]));
        }
    }
    
    checkCollisions(player) {
        this.powerUps.forEach((powerUp, index) => {
            if (checkCollision(powerUp, player)) {
                // 收集道具
                powerUp.isCollected = true;
                
                // 創建視覺回饋效果
                const centerX = powerUp.x + powerUp.width/2;
                const centerY = powerUp.y + powerUp.height/2;
                powerUpUIManager.createCollectionVisualFeedback(powerUp.type, powerUp.config, centerX, centerY);
                
                // 應用道具效果
                this.applyPowerUp(powerUp.type, player);
                
                // 移除道具
                this.powerUps.splice(index, 1);
                
                // 創建收集效果（保留原有的粒子效果）
                this.createCollectionEffect(centerX, centerY, powerUp.config.color);
            }
        });
    }
    
    applyPowerUp(type, player) {
        const config = this.powerUpDefinitions[type];
        if (!config) return;
        
        const effect = {
            type: type,
            config: config,
            startTime: Date.now(),
            duration: config.duration,
            active: true
        };
        
        // 顯示道具收集通知
        powerUpUIManager.showPowerUpNotification(type, config);
        
        // 根據道具類型應用效果
        switch (config.effect.type) {
            case 'fireRate':
                effect.originalFireRate = player.maxShootCooldown;
                player.maxShootCooldown = Math.max(1, player.maxShootCooldown * config.effect.multiplier);
                break;
                
            case 'spreadShot':
                effect.originalSpreadShot = player.hasSpreadShot || false;
                player.hasSpreadShot = true;
                player.spreadBulletCount = config.effect.bulletCount;
                player.spreadAngle = config.effect.spreadAngle;
                break;
                
            case 'shield':
                effect.shieldHits = config.effect.shieldHits;
                player.hasShield = true;
                player.shieldHits = config.effect.shieldHits;
                break;
                
            case 'timeSlow':
                effect.originalEnemySpeed = 1.0;
                // 這個效果會在遊戲場景中應用到敵人
                break;
                
            case 'homingShot':
                effect.originalHomingShot = player.hasHomingShot || false;
                player.hasHomingShot = true;
                player.homingStrength = config.effect.homingStrength;
                break;
                
            case 'piercingShot':
                effect.originalPiercingShot = player.hasPiercingShot || false;
                player.hasPiercingShot = true;
                player.maxPiercing = config.effect.maxPiercing;
                break;
        }
        
        // 儲存啟用的效果
        this.activePowerUps.set(type, effect);
        

    }
    
    updateActivePowerUps() {
        const currentTime = Date.now();
        
        this.activePowerUps.forEach((effect, type) => {
            if (!effect.active) return;
            
            // 檢查持續時間（護盾道具持續時間為-1，直到護盾耗盡）
            if (effect.duration > 0 && currentTime - effect.startTime >= effect.duration) {
                this.removePowerUpEffect(type, effect);
            }
        });
    }
    
    removePowerUpEffect(type, effect) {
        const gameScene = sceneManager.getCurrentScene();
        if (!gameScene || !(gameScene instanceof GameScene)) return;
        
        const player = gameScene.player;
        
        // 根據道具類型移除效果
        switch (effect.config.effect.type) {
            case 'fireRate':
                player.maxShootCooldown = effect.originalFireRate;
                break;
                
            case 'spreadShot':
                player.hasSpreadShot = effect.originalSpreadShot;
                player.spreadBulletCount = 1;
                player.spreadAngle = 0;
                break;
                
            case 'shield':
                player.hasShield = false;
                player.shieldHits = 0;
                break;
                
            case 'timeSlow':
                // 時間減緩效果會自動恢復
                break;
                
            case 'homingShot':
                player.hasHomingShot = effect.originalHomingShot;
                player.homingStrength = 0;
                break;
                
            case 'piercingShot':
                player.hasPiercingShot = effect.originalPiercingShot;
                player.maxPiercing = 0;
                break;
        }
        
        // 移除效果
        effect.active = false;
        this.activePowerUps.delete(type);
        

    }
    
    // 護盾受到傷害時調用
    damageShield(player) {
        const shieldEffect = this.activePowerUps.get('SHIELD');
        if (shieldEffect && shieldEffect.active) {
            shieldEffect.shieldHits--;
            player.shieldHits = shieldEffect.shieldHits;
            
            if (shieldEffect.shieldHits <= 0) {
                this.removePowerUpEffect('SHIELD', shieldEffect);
            }
            
            return true; // 護盾吸收了傷害
        }
        return false; // 沒有護盾
    }
    
    // 獲取時間減緩效果的倍數
    getTimeSlowMultiplier() {
        const timeSlowEffect = this.activePowerUps.get('TIME_SLOW');
        if (timeSlowEffect && timeSlowEffect.active) {
            return timeSlowEffect.config.effect.enemySpeedMultiplier;
        }
        return 1.0; // 正常速度
    }
    
    createCollectionEffect(x, y, color) {
        const gameScene = sceneManager.getCurrentScene();
        if (gameScene && gameScene instanceof GameScene) {
            // 創建收集粒子效果
            for (let i = 0; i < 8; i++) {
                gameScene.particles.push(new Particle(x, y, color));
            }
        }
    }
    
    draw() {
        this.powerUps.forEach(powerUp => powerUp.draw());
    }
    
    getActivePowerUps() {
        return Array.from(this.activePowerUps.values()).filter(effect => effect.active);
    }
    
    clearAllPowerUps() {
        this.powerUps = [];
        
        // 移除所有啟用的效果
        this.activePowerUps.forEach((effect, type) => {
            if (effect.active) {
                this.removePowerUpEffect(type, effect);
            }
        });
        
        this.activePowerUps.clear();
    }
}