// 主題視覺效果系統
class ThemeVisualEffects {
    constructor() {
        this.backgroundParticles = [];
        this.screenEffects = {
            scanlines: false,
            vignette: false,
            colorFilter: 'none'
        };
        this.transitionEffect = {
            active: false,
            progress: 0,
            duration: 60, // 1秒 (60fps)
            type: 'fade'
        };
        this.currentTheme = null;
    }
    
    // 初始化主題視覺效果
    initializeThemeEffects(theme) {
        if (!theme || !theme.effects) return;
        
        this.currentTheme = theme;
        this.screenEffects = { ...theme.effects.screenEffects };
        
        // 初始化背景粒子
        this.initializeBackgroundParticles(theme.effects.backgroundParticles);
        
        // 觸發主題切換過渡效果
        this.startThemeTransition();
    }
    
    // 初始化背景粒子系統
    initializeBackgroundParticles(particleConfig) {
        if (!particleConfig) return;
        
        this.backgroundParticles = [];
        
        for (let i = 0; i < particleConfig.density; i++) {
            this.backgroundParticles.push(this.createBackgroundParticle(particleConfig));
        }
    }
    
    // 創建背景粒子
    createBackgroundParticle(config) {
        const particle = {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speed: config.speed * (0.5 + Math.random() * 0.5),
            color: config.colors[Math.floor(Math.random() * config.colors.length)],
            opacity: Math.random() * 0.6 + 0.2,
            type: config.type,
            // 特定類型的額外屬性
            angle: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.02,
            pulsePhase: Math.random() * Math.PI * 2,
            pulseSpeed: 0.02 + Math.random() * 0.03
        };
        
        // 根據粒子類型設定特殊屬性
        switch (config.type) {
            case 'tech':
                particle.shape = Math.random() > 0.5 ? 'square' : 'diamond';
                particle.glowIntensity = 0.3 + Math.random() * 0.4;
                break;
            case 'cosmic':
                particle.shape = 'star';
                particle.twinklePhase = Math.random() * Math.PI * 2;
                particle.twinkleSpeed = 0.05 + Math.random() * 0.05;
                break;
            case 'forest':
                particle.shape = Math.random() > 0.7 ? 'leaf' : 'dot';
                particle.driftX = (Math.random() - 0.5) * 0.5;
                break;
        }
        
        return particle;
    }
    
    // 開始主題切換過渡效果
    startThemeTransition() {
        this.transitionEffect.active = true;
        this.transitionEffect.progress = 0;
    }
    
    // 更新視覺效果
    update() {
        // 更新背景粒子
        this.updateBackgroundParticles();
        
        // 更新過渡效果
        this.updateTransitionEffect();
    }
    
    // 更新背景粒子
    updateBackgroundParticles() {
        if (!this.currentTheme || !this.currentTheme.effects.backgroundParticles) return;
        
        const config = this.currentTheme.effects.backgroundParticles;
        
        this.backgroundParticles.forEach(particle => {
            // 基本移動
            particle.y += particle.speed;
            
            // 根據粒子類型更新
            switch (particle.type) {
                case 'tech':
                    particle.angle += particle.rotationSpeed;
                    particle.opacity = 0.3 + 0.3 * Math.sin(particle.pulsePhase);
                    particle.pulsePhase += particle.pulseSpeed;
                    break;
                    
                case 'cosmic':
                    particle.opacity = 0.4 + 0.4 * Math.sin(particle.twinklePhase);
                    particle.twinklePhase += particle.twinkleSpeed;
                    particle.x += Math.sin(particle.angle) * 0.2;
                    particle.angle += 0.01;
                    break;
                    
                case 'forest':
                    particle.x += particle.driftX;
                    particle.opacity = 0.2 + 0.3 * Math.sin(particle.pulsePhase);
                    particle.pulsePhase += particle.pulseSpeed;
                    break;
            }
            
            // 重置超出螢幕的粒子
            if (particle.y > canvas.height + 10) {
                particle.y = -10;
                particle.x = Math.random() * canvas.width;
            }
            
            if (particle.x < -10 || particle.x > canvas.width + 10) {
                particle.x = Math.random() * canvas.width;
            }
        });
    }
    
    // 更新過渡效果
    updateTransitionEffect() {
        if (!this.transitionEffect.active) return;
        
        this.transitionEffect.progress++;
        
        if (this.transitionEffect.progress >= this.transitionEffect.duration) {
            this.transitionEffect.active = false;
            this.transitionEffect.progress = 0;
        }
    }
    
    // 繪製背景粒子
    drawBackgroundParticles() {
        if (!this.currentTheme || !this.currentTheme.effects.backgroundParticles || 
            !settingsManager.getSetting('enableParticleEffects')) return;
        
        this.backgroundParticles.forEach(particle => {
            ctx.save();
            ctx.globalAlpha = particle.opacity;
            
            // 根據粒子類型繪製
            switch (particle.shape) {
                case 'square':
                    this.drawSquareParticle(particle);
                    break;
                case 'diamond':
                    this.drawDiamondParticle(particle);
                    break;
                case 'star':
                    this.drawStarParticle(particle);
                    break;
                case 'leaf':
                    this.drawLeafParticle(particle);
                    break;
                default:
                    this.drawDotParticle(particle);
                    break;
            }
            
            ctx.restore();
        });
    }
    
    // 繪製方形粒子
    drawSquareParticle(particle) {
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.angle);
        
        // 光暈效果
        if (particle.glowIntensity > 0) {
            const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, particle.size * 3);
            gradient.addColorStop(0, particle.color + Math.floor(particle.glowIntensity * 255).toString(16).padStart(2, '0'));
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.fillRect(-particle.size * 3, -particle.size * 3, particle.size * 6, particle.size * 6);
        }
        
        ctx.fillStyle = particle.color;
        ctx.fillRect(-particle.size/2, -particle.size/2, particle.size, particle.size);
    }
    
    // 繪製菱形粒子
    drawDiamondParticle(particle) {
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.angle);
        
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.moveTo(0, -particle.size);
        ctx.lineTo(particle.size, 0);
        ctx.lineTo(0, particle.size);
        ctx.lineTo(-particle.size, 0);
        ctx.closePath();
        ctx.fill();
    }
    
    // 繪製星形粒子
    drawStarParticle(particle) {
        ctx.translate(particle.x, particle.y);
        
        // 閃爍效果
        const twinkle = 0.5 + 0.5 * Math.sin(particle.twinklePhase);
        ctx.globalAlpha *= twinkle;
        
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5;
            const x = Math.cos(angle) * particle.size;
            const y = Math.sin(angle) * particle.size;
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.closePath();
        ctx.fill();
    }
    
    // 繪製葉子粒子
    drawLeafParticle(particle) {
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.angle);
        
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, particle.size, particle.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // 繪製點狀粒子
    drawDotParticle(particle) {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // 繪製螢幕效果
    drawScreenEffects() {
        if (!this.currentTheme || !this.currentTheme.effects.screenEffects || 
            !settingsManager.getSetting('enableScreenEffects')) return;
        
        const effects = this.screenEffects; // 使用可能被設定覆蓋的效果
        
        // 掃描線效果
        if (effects.scanlines) {
            this.drawScanlines();
        }
        
        // 暈影效果
        if (effects.vignette) {
            this.drawVignette();
        }
        
        if (effects.colorFilter && effects.colorFilter !== 'none') {
            canvas.style.filter = effects.colorFilter;
        } else {
            canvas.style.filter = 'none';
        }
    }
    
    // 繪製掃描線
    drawScanlines() {
        ctx.save();
        ctx.globalAlpha = 0.1;
        ctx.fillStyle = '#000000';
        
        for (let y = 0; y < canvas.height; y += 4) {
            ctx.fillRect(0, y, canvas.width, 2);
        }
        
        ctx.restore();
    }
    
    // 繪製暈影效果
    drawVignette() {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.max(canvas.width, canvas.height) * 0.8;
        
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(0.7, 'transparent');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.4)');
        
        ctx.save();
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
    }
    
    // 繪製過渡效果
    drawTransitionEffect() {
        if (!this.transitionEffect.active) return;
        
        const progress = this.transitionEffect.progress / this.transitionEffect.duration;
        
        switch (this.transitionEffect.type) {
            case 'fade':
                this.drawFadeTransition(progress);
                break;
            case 'wipe':
                this.drawWipeTransition(progress);
                break;
        }
    }
    
    // 繪製淡入淡出過渡
    drawFadeTransition(progress) {
        const alpha = progress < 0.5 ? (0.5 - progress) * 2 : 0;
        
        if (alpha > 0) {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.restore();
        }
    }
    
    // 繪製擦除過渡
    drawWipeTransition(progress) {
        const wipeWidth = canvas.width * (1 - Math.abs(progress - 0.5) * 2);
        
        ctx.save();
        ctx.fillStyle = '#000000';
        ctx.fillRect((canvas.width - wipeWidth) / 2, 0, wipeWidth, canvas.height);
        ctx.restore();
    }
    
    // 創建主題特定的爆炸效果
    createThemedExplosion(x, y, type = 'normal') {
        if (!this.currentTheme || !this.currentTheme.effects) return [];
        
        const particles = [];
        const explosionStyle = this.currentTheme.effects.explosionStyle || 'normal';
        const colors = this.currentTheme.effects.particleColors || ['#ffff00'];
        
        let particleCount = 10;
        let speedMultiplier = 1;
        
        switch (explosionStyle) {
            case 'mechanical':
                particleCount = 15;
                speedMultiplier = 1.2;
                break;
            case 'energy':
                particleCount = 20;
                speedMultiplier = 1.5;
                break;
            case 'organic':
                particleCount = 12;
                speedMultiplier = 0.8;
                break;
        }
        
        for (let i = 0; i < particleCount; i++) {
            const particle = new ThemedParticle(x, y, colors[Math.floor(Math.random() * colors.length)], explosionStyle);
            particle.vx *= speedMultiplier;
            particle.vy *= speedMultiplier;
            particles.push(particle);
        }
        
        return particles;
    }
    
    // 清理資源
    cleanup() {
        this.backgroundParticles = [];
        canvas.style.filter = 'none';
    }
}