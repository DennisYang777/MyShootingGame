class PowerUpUIManager {
    constructor() {
        this.notifications = []; // 道具收集通知
        this.notificationTimer = 0;
        this.maxNotifications = 3;
        this.notificationDuration = 180; // 3秒 (60fps * 3)
        
        this.activeUIConfig = {
            startX: 10,
            startY: 100,
            iconSize: 32,
            spacing: 40,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: '#ffffff',
            textColor: '#ffffff',
            timerColor: '#ffff00',
            shieldColor: '#4444ff'
        };
        
        this.notificationConfig = {
            startX: canvas.width - 320,
            startY: 50,
            width: 300,
            height: 80,
            spacing: 90,
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            borderColor: '#00ff00',
            textColor: '#ffffff',
            titleColor: '#00ff00',
            descColor: '#cccccc'
        };
        
        // 詳細說明顯示配置
        this.detailConfig = {
            width: 350,
            maxHeight: 120,
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            borderColor: '#ffffff',
            titleColor: '#ffff00',
            textColor: '#ffffff',
            rarityColors: {
                common: '#ffffff',
                rare: '#4444ff',
                epic: '#ff44ff'
            }
        };
        
        // 視覺回饋效果
        this.visualEffects = {
            collectionParticles: [],
            screenFlash: { active: false, intensity: 0, color: '#ffffff' },
            powerUpGlow: new Map() // 儲存每個道具的光暈效果
        };
        
        // 道具定義的參考（將在初始化時設定）
        this.powerUpDefinitions = null;
    }
    
    // 創建道具收集的視覺回饋效果
    createCollectionVisualFeedback(powerUpType, config, x, y) {
        // 螢幕閃光效果
        this.visualEffects.screenFlash = {
            active: true,
            intensity: 0.3,
            color: config.glowColor,
            duration: 20,
            maxDuration: 20
        };
        
        // 創建收集粒子效果
        for (let i = 0; i < 15; i++) {
            this.visualEffects.collectionParticles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                life: 60,
                maxLife: 60,
                color: config.color,
                glowColor: config.glowColor,
                size: Math.random() * 4 + 2,
                alpha: 1
            });
        }
        
        // 道具光暈效果
        this.visualEffects.powerUpGlow.set(powerUpType, {
            intensity: 1.0,
            decay: 0.02,
            color: config.glowColor
        });
    }
    
    // 顯示道具收集通知
    showPowerUpNotification(powerUpType, config) {
        // 移除舊的相同類型通知
        this.notifications = this.notifications.filter(notif => notif.type !== powerUpType);
        
        // 創建新通知
        const notification = {
            type: powerUpType,
            config: config,
            startTime: Date.now(),
            life: this.notificationDuration,
            maxLife: this.notificationDuration,
            animationPhase: 'slideIn', // slideIn, show, slideOut
            x: canvas.width, // 從右側滑入
            targetX: this.notificationConfig.startX,
            y: this.notificationConfig.startY,
            alpha: 1,
            scale: 1,
            glowIntensity: 0
        };
        
        // 調整其他通知的位置
        this.notifications.forEach((notif, index) => {
            notif.y = this.notificationConfig.startY + (index + 1) * this.notificationConfig.spacing;
        });
        
        this.notifications.unshift(notification);
        
        // 限制通知數量
        if (this.notifications.length > this.maxNotifications) {
            this.notifications = this.notifications.slice(0, this.maxNotifications);
        }
        

    }
    
    // 更新通知動畫
    updateNotifications() {
        this.notifications = this.notifications.filter(notification => {
            notification.life--;
            
            // 更新動畫狀態
            const lifeRatio = notification.life / notification.maxLife;
            
            if (notification.life > notification.maxLife * 0.8) {
                // 滑入階段
                notification.animationPhase = 'slideIn';
                const slideProgress = (notification.maxLife - notification.life) / (notification.maxLife * 0.2);
                notification.x = canvas.width + (notification.targetX - canvas.width) * this.easeOutCubic(slideProgress);
                notification.scale = 0.8 + 0.2 * slideProgress;
                notification.alpha = slideProgress;
            } else if (notification.life > notification.maxLife * 0.2) {
                // 顯示階段
                notification.animationPhase = 'show';
                notification.x = notification.targetX;
                notification.scale = 1;
                notification.alpha = 1;
                notification.glowIntensity = 0.5 + 0.3 * Math.sin(Date.now() * 0.01);
            } else {
                // 滑出階段
                notification.animationPhase = 'slideOut';
                const fadeProgress = notification.life / (notification.maxLife * 0.2);
                notification.alpha = fadeProgress;
                notification.scale = 0.8 + 0.2 * fadeProgress;
            }
            
            return notification.life > 0;
        });
    }
    
    // 緩動函數
    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    // 繪製道具收集通知
    drawNotifications() {
        this.notifications.forEach(notification => {
            this.drawSingleNotification(notification);
        });
    }
    
    drawSingleNotification(notification) {
        const config = this.notificationConfig;
        
        ctx.save();
        ctx.globalAlpha = notification.alpha;
        
        // 計算位置
        const x = notification.x;
        const y = notification.y;
        const width = config.width * notification.scale;
        const height = config.height * notification.scale;
        
        // 繪製光暈效果（在顯示階段）
        if (notification.animationPhase === 'show' && notification.glowIntensity > 0) {
            const glowRadius = 20 * notification.glowIntensity;
            const gradient = ctx.createRadialGradient(
                x + width/2, y + height/2, 0,
                x + width/2, y + height/2, glowRadius
            );
            gradient.addColorStop(0, notification.config.glowColor + '40');
            gradient.addColorStop(1, 'transparent');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(x - glowRadius, y - glowRadius, width + glowRadius*2, height + glowRadius*2);
        }
        
        // 繪製背景
        ctx.fillStyle = config.backgroundColor;
        ctx.fillRect(x, y, width, height);
        
        // 繪製邊框
        ctx.strokeStyle = config.borderColor;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, width, height);
        
        // 繪製道具圖示
        const iconSize = 24 * notification.scale;
        const iconX = x + 15;
        const iconY = y + height/2 - iconSize/2;
        
        // 圖示背景
        ctx.fillStyle = notification.config.color;
        ctx.fillRect(iconX, iconY, iconSize, iconSize);
        
        // 圖示符號
        ctx.fillStyle = '#ffffff';
        ctx.font = `${16 * notification.scale}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
            notification.config.icon,
            iconX + iconSize/2,
            iconY + iconSize/2
        );
        
        // 繪製道具名稱
        ctx.fillStyle = config.titleColor;
        ctx.font = `bold ${14 * notification.scale}px Arial`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(
            notification.config.name,
            iconX + iconSize + 10,
            y + 8
        );
        
        // 繪製道具描述
        ctx.fillStyle = config.descColor;
        ctx.font = `${11 * notification.scale}px Arial`;
        ctx.fillText(
            notification.config.description,
            iconX + iconSize + 10,
            y + 25
        );
        
        // 繪製稀有度指示器
        const rarityColor = this.detailConfig.rarityColors[notification.config.rarity] || '#ffffff';
        ctx.fillStyle = rarityColor;
        ctx.font = `${10 * notification.scale}px Arial`;
        ctx.fillText(
            this.getRarityText(notification.config.rarity),
            iconX + iconSize + 10,
            y + 40
        );
        
        // 繪製 "已獲得!" 文字
        ctx.fillStyle = config.titleColor;
        ctx.font = `bold ${12 * notification.scale}px Arial`;
        ctx.textAlign = 'right';
        ctx.fillText(
            '已獲得!',
            x + width - 10,
            y + height - 15
        );
        
        ctx.restore();
    }
    
    // 繪製當前啟用的道具狀態
    drawActivePowerUps() {
        const activePowerUps = powerUpSystem.getActivePowerUps();
        if (activePowerUps.length === 0) return;
        
        const config = this.activeUIConfig;
        
        activePowerUps.forEach((effect, index) => {
            const x = config.startX;
            const y = config.startY + index * config.spacing;
            
            this.drawActivePowerUpItem(effect, x, y);
        });
    }
    
    drawActivePowerUpItem(effect, x, y) {
        const config = this.activeUIConfig;
        const iconSize = config.iconSize;
        
        // 計算剩餘時間和進度
        let progress = 1;
        let timeText = '';
        
        if (effect.duration > 0) {
            const elapsed = Date.now() - effect.startTime;
            const remaining = Math.max(0, effect.duration - elapsed);
            progress = remaining / effect.duration;
            const seconds = Math.ceil(remaining / 1000);
            timeText = `${seconds}s`;
        } else if (effect.type === 'SHIELD' && effect.shieldHits > 0) {
            timeText = `x${effect.shieldHits}`;
            progress = effect.shieldHits / 3; // 假設最大護盾次數為3
        }
        
        // 繪製背景容器
        const containerWidth = iconSize + 120;
        const containerHeight = iconSize + 8;
        
        ctx.fillStyle = config.backgroundColor;
        ctx.fillRect(x - 4, y - 4, containerWidth, containerHeight);
        
        // 繪製邊框
        ctx.strokeStyle = config.borderColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(x - 4, y - 4, containerWidth, containerHeight);
        
        // 繪製進度條背景（如果有持續時間）
        if (effect.duration > 0 || effect.type === 'SHIELD') {
            const progressBarY = y + iconSize + 2;
            const progressBarWidth = containerWidth - 8;
            const progressBarHeight = 3;
            
            // 背景
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.fillRect(x, progressBarY, progressBarWidth, progressBarHeight);
            
            // 進度
            let progressColor = config.timerColor;
            if (effect.type === 'SHIELD') {
                progressColor = config.shieldColor;
            } else if (progress < 0.3) {
                progressColor = '#ff4444'; // 紅色警告
            }
            
            ctx.fillStyle = progressColor;
            ctx.fillRect(x, progressBarY, progressBarWidth * progress, progressBarHeight);
        }
        
        // 繪製道具圖示背景
        ctx.fillStyle = effect.config.color;
        ctx.fillRect(x, y, iconSize, iconSize);
        
        // 繪製道具圖示邊框
        ctx.strokeStyle = effect.config.glowColor;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, iconSize, iconSize);
        
        // 繪製道具圖示符號
        ctx.fillStyle = '#ffffff';
        ctx.font = '18px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
            effect.config.icon,
            x + iconSize/2,
            y + iconSize/2
        );
        
        // 繪製道具名稱
        ctx.fillStyle = config.textColor;
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(
            effect.config.name,
            x + iconSize + 8,
            y + 2
        );
        
        // 繪製剩餘時間或次數
        if (timeText) {
            let timeColor = config.timerColor;
            if (effect.type === 'SHIELD') {
                timeColor = config.shieldColor;
            } else if (progress < 0.3) {
                timeColor = '#ff4444';
            }
            
            ctx.fillStyle = timeColor;
            ctx.font = 'bold 11px Arial';
            ctx.fillText(timeText, x + iconSize + 8, y + 16);
            
            // 繪製倒數動畫效果（當時間不足30%時）
            if (progress < 0.3 && progress > 0 && effect.duration > 0) {
                const pulseSize = 2 + Math.sin(Date.now() * 0.02) * 1;
                ctx.font = `bold ${11 + pulseSize}px Arial`;
                ctx.shadowColor = timeColor;
                ctx.shadowBlur = 5;
                ctx.fillText(timeText, x + iconSize + 8, y + 16);
                ctx.shadowBlur = 0;
            }
        }
        
        // 繪製脈衝效果（低時間警告）
        if (progress < 0.3 && progress > 0) {
            const time = Date.now() * 0.01;
            const pulseAlpha = 0.3 + 0.4 * Math.sin(time);
            const pulseSize = 2 + Math.sin(time * 1.5) * 2;
            
            ctx.globalAlpha = pulseAlpha;
            ctx.strokeStyle = '#ff4444';
            ctx.lineWidth = 3;
            ctx.strokeRect(x - pulseSize, y - pulseSize, iconSize + pulseSize * 2, iconSize + pulseSize * 2);
            
            // 添加警告文字
            if (effect.duration > 0) {
                ctx.fillStyle = '#ff4444';
                ctx.font = 'bold 10px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('即將結束!', x + iconSize/2, y - 8);
            }
            
            ctx.globalAlpha = 1;
        }
        
        // 繪製道具光暈效果（如果有的話）
        const glowEffect = this.visualEffects.powerUpGlow.get(effect.type);
        if (glowEffect && glowEffect.intensity > 0) {
            const glowRadius = 15 * glowEffect.intensity;
            const gradient = ctx.createRadialGradient(
                x + iconSize/2, y + iconSize/2, 0,
                x + iconSize/2, y + iconSize/2, glowRadius
            );
            gradient.addColorStop(0, glowEffect.color + '60');
            gradient.addColorStop(1, 'transparent');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(
                x - glowRadius, y - glowRadius,
                iconSize + glowRadius * 2, iconSize + glowRadius * 2
            );
        }
    }
    
    // 獲取稀有度文字
    getRarityText(rarity) {
        const rarityTexts = {
            common: '普通',
            rare: '稀有',
            epic: '史詩'
        };
        return rarityTexts[rarity] || '普通';
    }
    
    // 更新視覺效果
    updateVisualEffects() {
        // 更新螢幕閃光
        if (this.visualEffects.screenFlash.active) {
            this.visualEffects.screenFlash.duration--;
            this.visualEffects.screenFlash.intensity = 
                (this.visualEffects.screenFlash.duration / this.visualEffects.screenFlash.maxDuration) * 0.3;
            
            if (this.visualEffects.screenFlash.duration <= 0) {
                this.visualEffects.screenFlash.active = false;
            }
        }
        
        // 更新收集粒子
        this.visualEffects.collectionParticles = this.visualEffects.collectionParticles.filter(particle => {
            particle.life--;
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vx *= 0.98;
            particle.vy *= 0.98;
            particle.alpha = particle.life / particle.maxLife;
            return particle.life > 0;
        });
        
        // 更新道具光暈效果
        for (const [type, glow] of this.visualEffects.powerUpGlow) {
            glow.intensity -= glow.decay;
            if (glow.intensity <= 0) {
                this.visualEffects.powerUpGlow.delete(type);
            }
        }
    }
    
    // 繪製視覺回饋效果
    drawVisualEffects() {
        // 繪製螢幕閃光
        if (this.visualEffects.screenFlash.active) {
            ctx.globalAlpha = this.visualEffects.screenFlash.intensity;
            ctx.fillStyle = this.visualEffects.screenFlash.color;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.globalAlpha = 1;
        }
        
        // 繪製收集粒子
        this.visualEffects.collectionParticles.forEach(particle => {
            ctx.globalAlpha = particle.alpha;
            
            // 繪製粒子光暈
            const gradient = ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size * 2
            );
            gradient.addColorStop(0, particle.glowColor);
            gradient.addColorStop(1, 'transparent');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(
                particle.x - particle.size * 2,
                particle.y - particle.size * 2,
                particle.size * 4,
                particle.size * 4
            );
            
            // 繪製粒子核心
            ctx.fillStyle = particle.color;
            ctx.fillRect(
                particle.x - particle.size/2,
                particle.y - particle.size/2,
                particle.size,
                particle.size
            );
        });
        
        ctx.globalAlpha = 1;
    }
    
    // 繪製道具詳細說明（當滑鼠懸停時）
    drawPowerUpDetails(powerUpType, x, y) {
        const config = this.powerUpDefinitions[powerUpType];
        if (!config) return;
        
        const detailConfig = this.detailConfig;
        const padding = 15;
        const lineHeight = 16;
        
        // 計算文字行數和所需高度
        const lines = this.wrapText(config.detailedDescription, detailConfig.width - padding * 2, '12px Arial');
        const contentHeight = 60 + lines.length * lineHeight;
        const totalHeight = Math.min(contentHeight, detailConfig.maxHeight);
        
        // 調整位置避免超出螢幕
        let detailX = x + 40;
        let detailY = y - totalHeight - 10;
        
        if (detailX + detailConfig.width > canvas.width) {
            detailX = x - detailConfig.width - 10;
        }
        if (detailY < 0) {
            detailY = y + 40;
        }
        
        // 繪製背景
        ctx.fillStyle = detailConfig.backgroundColor;
        ctx.fillRect(detailX, detailY, detailConfig.width, totalHeight);
        
        // 繪製邊框
        ctx.strokeStyle = detailConfig.borderColor;
        ctx.lineWidth = 2;
        ctx.strokeRect(detailX, detailY, detailConfig.width, totalHeight);
        
        // 繪製道具名稱
        ctx.fillStyle = detailConfig.titleColor;
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(config.name, detailX + padding, detailY + padding);
        
        // 繪製稀有度
        const rarityColor = detailConfig.rarityColors[config.rarity];
        ctx.fillStyle = rarityColor;
        ctx.font = 'bold 12px Arial';
        ctx.fillText(
            `[${this.getRarityText(config.rarity)}]`,
            detailX + padding,
            detailY + padding + 20
        );
        
        // 繪製詳細描述
        ctx.fillStyle = detailConfig.textColor;
        ctx.font = '12px Arial';
        lines.forEach((line, index) => {
            ctx.fillText(
                line,
                detailX + padding,
                detailY + padding + 45 + index * lineHeight
            );
        });
        
        // 重置文字對齊
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
    }
    
    // 文字換行輔助函數
    wrapText(text, maxWidth, font) {
        ctx.font = font;
        const words = text.split(' ');
        const lines = [];
        let currentLine = '';
        
        for (const word of words) {
            const testLine = currentLine + (currentLine ? ' ' : '') + word;
            const metrics = ctx.measureText(testLine);
            
            if (metrics.width > maxWidth && currentLine) {
                lines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        }
        
        if (currentLine) {
            lines.push(currentLine);
        }
        
        return lines;
    }
    
    update() {
        this.updateNotifications();
        this.updateVisualEffects();
    }
    
    draw() {
        this.drawVisualEffects();
        this.drawActivePowerUps();
        this.drawNotifications();
    }
    
    // 檢查是否應該顯示道具詳細資訊（預留給滑鼠互動）
    shouldShowPowerUpDetails(mouseX, mouseY) {
        const activePowerUps = powerUpSystem.getActivePowerUps();
        const config = this.activeUIConfig;
        
        for (let i = 0; i < activePowerUps.length; i++) {
            const x = config.startX;
            const y = config.startY + i * config.spacing;
            const width = config.iconSize + 120;
            const height = config.iconSize + 8;
            
            if (mouseX >= x - 4 && mouseX <= x + width &&
                mouseY >= y - 4 && mouseY <= y + height) {
                return activePowerUps[i].type;
            }
        }
        
        return null;
    }
    
    // 獲取道具效果的狀態文字
    getPowerUpStatusText(effect) {
        if (effect.type === 'SHIELD') {
            return `剩餘護盾: ${effect.shieldHits}`;
        } else if (effect.duration > 0) {
            const elapsed = Date.now() - effect.startTime;
            const remaining = Math.max(0, effect.duration - elapsed);
            const seconds = Math.ceil(remaining / 1000);
            return `剩餘時間: ${seconds}秒`;
        }
        return '永久效果';
    }
    
    // 清除所有通知
    clearNotifications() {
        this.notifications = [];
        
        // 清除視覺效果
        this.visualEffects.collectionParticles = [];
        this.visualEffects.screenFlash.active = false;
        this.visualEffects.powerUpGlow.clear();
    }
}