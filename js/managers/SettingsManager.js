// 設定管理系統
class SettingsManager {
    constructor() {
        this.settings = {
            selectedTheme: 'kamen_rider',
            selectedCharacter: 'rider1',
            showIntroduction: true,
            volume: 1.0,
            enableParticleEffects: true,
            enableScreenEffects: true,
            particleDensity: 1.0, // 0.5 = 低, 1.0 = 正常, 1.5 = 高
            enableBulletTrails: true,
            maxParticles: 200,
            performanceMode: false // 效能模式會降低視覺效果
        };
        
        this.storageKey = 'spaceShooterSettings';
        this.loadSettings();
    }
    
    // 載入設定
    loadSettings() {
        try {
            const savedSettings = localStorage.getItem(this.storageKey);
            if (savedSettings) {
                const parsed = JSON.parse(savedSettings);
                this.settings = { ...this.settings, ...parsed };

                return true;
            }
        } catch (error) {
            console.error('載入設定失敗:', error);
        }
        return false;
    }
    
    // 保存設定
    saveSettings() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.settings));

            return true;
        } catch (error) {
            console.error('保存設定失敗:', error);
            return false;
        }
    }
    
    // 獲取設定值
    getSetting(key) {
        return this.settings[key];
    }
    
    // 設定值
    setSetting(key, value) {
        if (this.settings.hasOwnProperty(key)) {
            this.settings[key] = value;
            this.saveSettings();
            
            // 觸發設定變更事件
            this.onSettingChanged(key, value);
            return true;
        }
        return false;
    }
    
    // 設定變更回調
    onSettingChanged(key, value) {
        switch (key) {
            case 'selectedTheme':
                sceneManager.setTheme(value);
                break;
                
            case 'selectedCharacter':
                sceneManager.setCharacter(value);
                break;
                
            case 'enableParticleEffects':
                this.updateParticleEffects(value);
                break;
                
            case 'enableScreenEffects':
                this.updateScreenEffects(value);
                break;
                
            case 'particleDensity':
                this.updateParticleDensity(value);
                break;
                
            case 'performanceMode':
                this.updatePerformanceMode(value);
                break;
        }
    }
    
    // 更新粒子效果設定
    updateParticleEffects(enabled) {
        if (!enabled) {
            // 清除現有粒子
            themeVisualEffects.backgroundParticles = [];
        } else {
            // 重新初始化粒子
            const theme = themeSystem.getCurrentTheme();
            if (theme && theme.effects.backgroundParticles) {
                themeVisualEffects.initializeBackgroundParticles(theme.effects.backgroundParticles);
            }
        }
    }
    
    // 更新螢幕效果設定
    updateScreenEffects(enabled) {
        if (!enabled) {
            // 禁用螢幕效果
            canvas.style.filter = 'none';
            themeVisualEffects.screenEffects = {
                scanlines: false,
                vignette: false,
                colorFilter: 'none'
            };
        } else {
            // 重新啟用螢幕效果
            const theme = themeSystem.getCurrentTheme();
            if (theme && theme.effects.screenEffects) {
                themeVisualEffects.screenEffects = { ...theme.effects.screenEffects };
            }
        }
    }
    
    // 更新粒子密度
    updateParticleDensity(density) {
        const theme = themeSystem.getCurrentTheme();
        if (theme && theme.effects.backgroundParticles) {
            const config = { ...theme.effects.backgroundParticles };
            config.density = Math.floor(config.density * density);
            themeVisualEffects.initializeBackgroundParticles(config);
        }
    }
    
    // 更新效能模式
    updatePerformanceMode(enabled) {
        if (enabled) {
            // 效能模式：降低視覺效果
            this.setSetting('enableScreenEffects', false);
            this.setSetting('particleDensity', 0.5);
            this.setSetting('enableBulletTrails', false);
            this.setSetting('maxParticles', 100);
        } else {
            // 正常模式：恢復視覺效果
            this.setSetting('enableScreenEffects', true);
            this.setSetting('particleDensity', 1.0);
            this.setSetting('enableBulletTrails', true);
            this.setSetting('maxParticles', 200);
        }
    }
    
    // 重置設定到預設值
    resetSettings() {
        this.settings = {
            selectedTheme: 'kamen_rider',
            selectedCharacter: 'rider1',
            showIntroduction: true,
            volume: 1.0,
            enableParticleEffects: true,
            enableScreenEffects: true,
            particleDensity: 1.0,
            enableBulletTrails: true,
            maxParticles: 200,
            performanceMode: false
        };
        
        this.saveSettings();
        
        // 應用重置的設定
        Object.keys(this.settings).forEach(key => {
            this.onSettingChanged(key, this.settings[key]);
        });
    }
    
    // 獲取所有設定
    getAllSettings() {
        return { ...this.settings };
    }
}