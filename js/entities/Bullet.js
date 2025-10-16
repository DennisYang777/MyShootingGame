// 子彈類別
class Bullet {
    constructor(x, y, direction = -1, color = null) {
        this.x = x;
        this.y = y;
        this.width = 4;
        this.height = 10;
        this.speed = 8 * direction;
        this.vx = 0; // 水平速度分量
        this.vy = this.speed; // 垂直速度分量
        
        // 如果提供了顏色則使用，否則使用預設顏色
        if (color) {
            this.color = color;
        } else {
            this.color = direction === -1 ? '#ffff00' : '#ff0000';
        }
        
        // 強化道具效果屬性
        this.isHoming = false;
        this.homingStrength = 0;
        this.isPiercing = false;
        this.piercingCount = 0;
        this.maxPiercing = 0;
        this.target = null;
        
        // 主題軌跡效果
        this.trail = [];
        this.maxTrailLength = 8;
        this.hasTrail = false;
        
        // 檢查當前主題是否支援子彈軌跡且設定啟用
        const theme = themeSystem.getCurrentTheme();
        if (theme && theme.effects && theme.effects.bulletTrails && 
            settingsManager.getSetting('enableBulletTrails')) {
            this.hasTrail = true;
            this.trailColor = theme.effects.trailColor || this.color;
        }
    }
    
    update() {
        // 記錄軌跡位置
        if (this.hasTrail) {
            this.trail.push({ x: this.x, y: this.y });
            if (this.trail.length > this.maxTrailLength) {
                this.trail.shift();
            }
        }
        
        // 追蹤效果
        if (this.isHoming && this.speed < 0) { // 只對玩家子彈應用追蹤
            this.updateHoming();
        }
        
        // 更新位置
        this.x += this.vx;
        this.y += this.vy;
    }
    
    updateHoming() {
        // 尋找最近的敵人
        const gameScene = sceneManager.getCurrentScene();
        if (!gameScene || !(gameScene instanceof GameScene)) return;
        
        let nearestEnemy = null;
        let nearestDistance = Infinity;
        
        gameScene.enemies.forEach(enemy => {
            const dx = enemy.x + enemy.width/2 - (this.x + this.width/2);
            const dy = enemy.y + enemy.height/2 - (this.y + this.height/2);
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < nearestDistance && distance < 200) { // 追蹤範圍200像素
                nearestDistance = distance;
                nearestEnemy = enemy;
            }
        });
        
        if (nearestEnemy) {
            const dx = nearestEnemy.x + nearestEnemy.width/2 - (this.x + this.width/2);
            const dy = nearestEnemy.y + nearestEnemy.height/2 - (this.y + this.height/2);
            
            // 正規化方向向量
            const length = Math.sqrt(dx * dx + dy * dy);
            if (length > 0) {
                const targetVx = (dx / length) * Math.abs(this.speed);
                const targetVy = (dy / length) * Math.abs(this.speed);
                
                // 平滑轉向
                this.vx += (targetVx - this.vx) * this.homingStrength;
                this.vy += (targetVy - this.vy) * this.homingStrength;
                
                // 限制速度
                const currentSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
                if (currentSpeed > Math.abs(this.speed)) {
                    this.vx = (this.vx / currentSpeed) * Math.abs(this.speed);
                    this.vy = (this.vy / currentSpeed) * Math.abs(this.speed);
                }
            }
        }
    }
    
    draw() {
        // 繪製軌跡效果
        if (this.hasTrail && this.trail.length > 1) {
            this.drawTrail();
        }
        
        // 繪製子彈主體
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // 繪製子彈光暈（如果主題支援）
        const theme = themeSystem.getCurrentTheme();
        if (theme && theme.effects && theme.effects.glowIntensity > 0) {
            this.drawGlow(theme.effects.glowIntensity);
        }
    }
    
    drawTrail() {
        if (this.trail.length < 2) return;
        
        ctx.save();
        
        for (let i = 0; i < this.trail.length - 1; i++) {
            const alpha = (i + 1) / this.trail.length * 0.6;
            const size = (i + 1) / this.trail.length * this.width;
            
            ctx.globalAlpha = alpha;
            ctx.fillStyle = this.trailColor;
            
            const pos = this.trail[i];
            ctx.fillRect(
                pos.x + (this.width - size) / 2,
                pos.y,
                size,
                this.height * 0.8
            );
        }
        
        ctx.restore();
    }
    
    drawGlow(intensity) {
        const glowSize = Math.max(this.width, this.height) * 2;
        const gradient = ctx.createRadialGradient(
            this.x + this.width / 2,
            this.y + this.height / 2,
            0,
            this.x + this.width / 2,
            this.y + this.height / 2,
            glowSize
        );
        
        const alpha = Math.floor(intensity * 100).toString(16).padStart(2, '0');
        gradient.addColorStop(0, this.color + alpha);
        gradient.addColorStop(1, 'transparent');
        
        ctx.save();
        ctx.fillStyle = gradient;
        ctx.fillRect(
            this.x - glowSize / 2,
            this.y - glowSize / 2,
            this.width + glowSize,
            this.height + glowSize
        );
        ctx.restore();
    }
    
    isOffScreen() {
        return this.y < 0 || this.y > canvas.height;
    }
}