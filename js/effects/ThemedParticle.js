// 主題特定粒子類別
class ThemedParticle extends Particle {
    constructor(x, y, color, style = 'normal') {
        super(x, y, color);
        this.style = style;
        this.rotationAngle = 0;
        this.rotationSpeed = (Math.random() - 0.5) * 0.2;
        
        // 根據樣式調整屬性
        switch (style) {
            case 'mechanical':
                this.shape = 'square';
                this.life = 40;
                this.maxLife = 40;
                break;
            case 'energy':
                this.shape = 'star';
                this.life = 25;
                this.maxLife = 25;
                this.glowIntensity = 0.8;
                break;
            case 'organic':
                this.shape = 'circle';
                this.life = 35;
                this.maxLife = 35;
                break;
            default:
                this.shape = 'circle';
                break;
        }
    }
    
    update() {
        super.update();
        this.rotationAngle += this.rotationSpeed;
    }
    
    draw() {
        const alpha = this.life / this.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        
        // 光暈效果（能量樣式）
        if (this.style === 'energy' && this.glowIntensity > 0) {
            const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, 8);
            gradient.addColorStop(0, this.color + Math.floor(this.glowIntensity * alpha * 255).toString(16).padStart(2, '0'));
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.fillRect(this.x - 8, this.y - 8, 16, 16);
        }
        
        ctx.fillStyle = this.color;
        
        switch (this.shape) {
            case 'square':
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotationAngle);
                ctx.fillRect(-1.5, -1.5, 3, 3);
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                break;
            case 'star':
                this.drawStar();
                break;
            default:
                ctx.fillRect(this.x, this.y, 3, 3);
                break;
        }
        
        ctx.restore();
    }
    
    drawStar() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotationAngle);
        
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5;
            const x = Math.cos(angle) * 2;
            const y = Math.sin(angle) * 2;
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }
}