// 效能監控系統
class PerformanceMonitor {
    constructor() {
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.fps = 60;
        this.frameTimeHistory = [];
        this.maxHistoryLength = 60; // 1秒的歷史記錄
        
        this.performanceThresholds = {
            lowFPS: 45,
            criticalFPS: 30,
            highFrameTime: 20 // 毫秒
        };
        
        this.autoOptimization = true;
        this.optimizationCooldown = 0;
        this.maxOptimizationCooldown = 300; // 5秒
    }
    
    // 更新效能統計
    update() {
        const currentTime = performance.now();
        const frameTime = currentTime - this.lastTime;
        
        this.frameTimeHistory.push(frameTime);
        if (this.frameTimeHistory.length > this.maxHistoryLength) {
            this.frameTimeHistory.shift();
        }
        
        this.frameCount++;
        
        if (this.frameCount % 60 === 0) {
            this.calculateFPS();
            this.checkPerformance();
        }
        
        this.lastTime = currentTime;
        
        // 減少優化冷卻時間
        if (this.optimizationCooldown > 0) {
            this.optimizationCooldown--;
        }
    }
    
    calculateFPS() {
        if (this.frameTimeHistory.length === 0) return;
        
        const averageFrameTime = this.frameTimeHistory.reduce((sum, time) => sum + time, 0) / this.frameTimeHistory.length;
        this.fps = Math.round(1000 / averageFrameTime);
    }
    
    // 檢查效能並自動優化
    checkPerformance() {
        if (!this.autoOptimization || this.optimizationCooldown > 0) return;
        
        const avgFrameTime = this.getAverageFrameTime();
        
        // 效能過低時自動優化
        if (this.fps < this.performanceThresholds.criticalFPS || avgFrameTime > this.performanceThresholds.highFrameTime) {
            this.applyPerformanceOptimization('aggressive');
            this.optimizationCooldown = this.maxOptimizationCooldown;
        } else if (this.fps < this.performanceThresholds.lowFPS) {
            this.applyPerformanceOptimization('moderate');
            this.optimizationCooldown = this.maxOptimizationCooldown / 2;
        }
    }
    
    // 應用效能優化
    applyPerformanceOptimization(level) {
        console.log(`應用效能優化: ${level} (FPS: ${this.fps})`);
        
        switch (level) {
            case 'aggressive':
                // 激進優化：大幅降低視覺效果
                settingsManager.setSetting('performanceMode', true);
                settingsManager.setSetting('particleDensity', 0.3);
                settingsManager.setSetting('maxParticles', 50);
                this.limitParticleCount(50);
                break;
                
            case 'moderate':
                // 適度優化：部分降低視覺效果
                settingsManager.setSetting('particleDensity', 0.7);
                settingsManager.setSetting('maxParticles', 100);
                this.limitParticleCount(100);
                break;
        }
    }
    
    // 限制粒子數量
    limitParticleCount(maxCount) {
        const gameScene = sceneManager.getCurrentScene();
        if (gameScene && gameScene instanceof GameScene) {
            // 限制遊戲場景中的粒子數量
            if (gameScene.particles.length > maxCount) {
                gameScene.particles = gameScene.particles.slice(0, maxCount);
            }
        }
        
        // 限制背景粒子數量
        if (themeVisualEffects.backgroundParticles.length > maxCount / 2) {
            themeVisualEffects.backgroundParticles = themeVisualEffects.backgroundParticles.slice(0, Math.floor(maxCount / 2));
        }
    }
    
    // 獲取平均幀時間
    getAverageFrameTime() {
        if (this.frameTimeHistory.length === 0) return 0;
        return this.frameTimeHistory.reduce((sum, time) => sum + time, 0) / this.frameTimeHistory.length;
    }
    
    // 獲取效能統計
    getStats() {
        return {
            fps: this.fps,
            averageFrameTime: this.getAverageFrameTime(),
            frameCount: this.frameCount
        };
    }
    
    // 啟用/禁用自動優化
    setAutoOptimization(enabled) {
        this.autoOptimization = enabled;
    }
}