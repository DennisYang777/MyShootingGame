// 強化道具類別
class PowerUp {
    constructor(x, y, type, config) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 30;
        this.speed = 1 + Math.random() * 2; // 緩慢下降
        this.type = type;
        this.config = config;
        this.isCollected = false;
        
        // 視覺效果屬性
        this.pulseTimer = 0;
        this.rotationAngle = 0;
        this.glowIntensity = 0;
        this.bobOffset = Math.random() * Math.PI * 2; // 隨機起始相位
        
        // 粒子軌跡效果
        this.trailParticles = [];
        this.trailTimer = 0;
    }
    
    update() {
        // 基本移動
        this.y += this.speed;
        
        // 視覺效果更新
        this.pulseTimer += 0.1;
        this.rotationAngle += 0.05;
        this.glowIntensity = 0.5 + 0.3 * Math.sin(this.pulseTimer * 2);
        
        // 輕微的左右搖擺
        this.x += Math.sin(this.pulseTimer) * 0.5;
        
        // 更新軌跡粒子
        this.updateTrailParticles();
        
        // 生成軌跡粒子
        this.trailTimer++;
        if (this.trailTimer >= 3) {
            this.createTrailParticle();
            this.trailTimer = 0;
        }
    }
    
    updateTrailParticles() {
        this.trailParticles = this.trailParticles.filter(particle => {
            particle.life--;
            particle.y += particle.vy;
            particle.x += particle.vx;
            particle.alpha = particle.life / particle.maxLife;
            return particle.life > 0;
        });
    }
    
    createTrailParticle() {
        this.trailParticles.push({
            x: this.x + this.width / 2 + (Math.random() - 0.5) * 10,
            y: this.y + this.height / 2 + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 2 + 1,
            life: 20,
            maxLife: 20,
            alpha: 1,
            color: this.config.glowColor
        });
    }
    
    draw() {
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        
        // 繪製軌跡粒子
        this.drawTrailParticles();
        
        // 繪製光暈效果
        this.drawGlow(centerX, centerY);
        
        // 繪製主體
        this.drawMainBody(centerX, centerY);
        
        // 繪製圖示
        this.drawIcon(centerX, centerY);
        
        // 繪製邊框
        this.drawBorder(centerX, centerY);
    }
    
    drawTrailParticles() {
        this.trailParticles.forEach(particle => {
            ctx.globalAlpha = particle.alpha * 0.6;
            ctx.fillStyle = particle.color;
            ctx.fillRect(particle.x - 1, particle.y - 1, 2, 2);
        });
        ctx.globalAlpha = 1;
    }
    
    drawGlow(centerX, centerY) {
        // 外層光暈
        const glowRadius = 25 + 5 * Math.sin(this.pulseTimer * 3);
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, glowRadius);
        gradient.addColorStop(0, this.config.glowColor + '40'); // 25% 透明度
        gradient.addColorStop(0.7, this.config.glowColor + '20'); // 12% 透明度
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(centerX - glowRadius, centerY - glowRadius, glowRadius * 2, glowRadius * 2);
    }
    
    drawMainBody(centerX, centerY) {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(this.rotationAngle);
        
        // 主體背景
        const bodyGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.width / 2);
        bodyGradient.addColorStop(0, this.config.color);
        bodyGradient.addColorStop(0.7, this.config.color + 'CC'); // 80% 透明度
        bodyGradient.addColorStop(1, this.config.color + '80'); // 50% 透明度
        
        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.arc(0, 0, this.width / 2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    drawIcon(centerX, centerY) {
        // 繪製道具圖示
        ctx.fillStyle = '#ffffff';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // 添加文字陰影效果
        ctx.shadowColor = '#000000';
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        
        ctx.fillText(this.config.icon, centerX, centerY);
        
        // 重置陰影
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }
    
    drawBorder(centerX, centerY) {
        // 繪製脈衝邊框
        const borderIntensity = 0.8 + 0.2 * Math.sin(this.pulseTimer * 4);
        ctx.strokeStyle = this.config.glowColor + Math.floor(borderIntensity * 255).toString(16).padStart(2, '0');
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, this.width / 2 + 2, 0, Math.PI * 2);
        ctx.stroke();
    }
    
    isOffScreen() {
        return this.y > canvas.height + 50;
    }
}