// 主題系統
class ThemeSystem {
    constructor() {
        this.themes = new Map();
        this.currentTheme = null;
        this.defaultTheme = 'kamen_rider';
        
        // 初始化所有主題配置
        this.initializeThemes();
    }
    
    initializeThemes() {
        // 假面騎士主題
        this.themes.set('kamen_rider', {
            name: 'kamen_rider',
            displayName: '假面騎士',
            colors: {
                background: '#1a1a2e',
                backgroundGradient: {
                    start: '#1a1a2e',
                    end: '#16213e'
                },
                player: '#e94560',
                playerAccent: '#f39c12',
                enemy: '#16213e',
                enemyAccent: '#ffffff',
                bullet: '#f39c12',
                enemyBullet: '#e94560',
                ui: '#e94560',
                uiAccent: '#f39c12',
                stars: '#ffffff',
                explosion: '#ff8800',
                playerExplosion: '#ff0000'
            },
            characters: [
                { 
                    id: 'rider1', 
                    name: '假面騎士1號', 
                    stats: { speed: 5, fireRate: 10, health: 3 },
                    colors: { primary: '#e94560', secondary: '#f39c12', accent: '#ffffff' }
                },
                { 
                    id: 'rider2', 
                    name: '假面騎士2號', 
                    stats: { speed: 6, fireRate: 8, health: 2 },
                    colors: { primary: '#00ff00', secondary: '#f39c12', accent: '#ffffff' }
                },
                { 
                    id: 'rider3', 
                    name: '假面騎士電王', 
                    stats: { speed: 4, fireRate: 12, health: 4 },
                    colors: { primary: '#ff6b6b', secondary: '#4ecdc4', accent: '#ffffff' }
                }
            ],
            effects: {
                particleColors: ['#e94560', '#f39c12', '#ffffff'],
                trailColor: '#e94560',
                glowIntensity: 0.8,
                // 主題特定的視覺效果配置
                backgroundParticles: {
                    type: 'tech',
                    density: 20,
                    colors: ['#e94560', '#f39c12', '#ffffff'],
                    speed: 0.8
                },
                screenEffects: {
                    scanlines: true,
                    vignette: true,
                    colorFilter: 'contrast(1.1) saturate(1.2)'
                },
                explosionStyle: 'mechanical',
                bulletTrails: true
            }
        });
        
        // 超人力霸王主題
        this.themes.set('ultraman', {
            name: 'ultraman',
            displayName: '超人力霸王',
            colors: {
                background: '#0f3460',
                backgroundGradient: {
                    start: '#0f3460',
                    end: '#533483'
                },
                player: '#e94560',
                playerAccent: '#f5f3f4',
                enemy: '#533483',
                enemyAccent: '#ffffff',
                bullet: '#f5f3f4',
                enemyBullet: '#ff6b6b',
                ui: '#e94560',
                uiAccent: '#f5f3f4',
                stars: '#f5f3f4',
                explosion: '#ffff00',
                playerExplosion: '#ff0000'
            },
            characters: [
                { 
                    id: 'ultra1', 
                    name: '初代超人', 
                    stats: { speed: 5, fireRate: 10, health: 3 },
                    colors: { primary: '#e94560', secondary: '#f5f3f4', accent: '#ffff00' }
                },
                { 
                    id: 'ultra2', 
                    name: '超人七號', 
                    stats: { speed: 7, fireRate: 7, health: 2 },
                    colors: { primary: '#ff0000', secondary: '#f5f3f4', accent: '#ffff00' }
                },
                { 
                    id: 'ultra3', 
                    name: '超人泰羅', 
                    stats: { speed: 4, fireRate: 15, health: 4 },
                    colors: { primary: '#0066ff', secondary: '#f5f3f4', accent: '#ffff00' }
                }
            ],
            effects: {
                particleColors: ['#e94560', '#f5f3f4', '#ffff00'],
                trailColor: '#f5f3f4',
                glowIntensity: 1.0,
                // 主題特定的視覺效果配置
                backgroundParticles: {
                    type: 'cosmic',
                    density: 25,
                    colors: ['#f5f3f4', '#e94560', '#ffff00'],
                    speed: 1.2
                },
                screenEffects: {
                    scanlines: false,
                    vignette: false,
                    colorFilter: 'brightness(1.1) contrast(1.2)'
                },
                explosionStyle: 'energy',
                bulletTrails: true
            }
        });
        
        // 哥吉拉主題
        this.themes.set('godzilla', {
            name: 'godzilla',
            displayName: '哥吉拉',
            colors: {
                background: '#2d4a22',
                backgroundGradient: {
                    start: '#2d4a22',
                    end: '#654321'
                },
                player: '#8fbc8f',
                playerAccent: '#32cd32',
                enemy: '#654321',
                enemyAccent: '#ffffff',
                bullet: '#32cd32',
                enemyBullet: '#ff4500',
                ui: '#8fbc8f',
                uiAccent: '#32cd32',
                stars: '#ffffff',
                explosion: '#ff8800',
                playerExplosion: '#ff0000'
            },
            characters: [
                { 
                    id: 'mecha1', 
                    name: '機械哥吉拉', 
                    stats: { speed: 4, fireRate: 8, health: 5 },
                    colors: { primary: '#8fbc8f', secondary: '#32cd32', accent: '#ffffff' }
                },
                { 
                    id: 'mecha2', 
                    name: '基多拉', 
                    stats: { speed: 6, fireRate: 12, health: 2 },
                    colors: { primary: '#ffd700', secondary: '#32cd32', accent: '#ffffff' }
                },
                { 
                    id: 'mecha3', 
                    name: '摩斯拉', 
                    stats: { speed: 8, fireRate: 6, health: 3 },
                    colors: { primary: '#dda0dd', secondary: '#32cd32', accent: '#ffffff' }
                }
            ],
            effects: {
                particleColors: ['#8fbc8f', '#32cd32', '#654321'],
                trailColor: '#32cd32',
                glowIntensity: 0.6,
                // 主題特定的視覺效果配置
                backgroundParticles: {
                    type: 'forest',
                    density: 15,
                    colors: ['#228b22', '#32cd32', '#90ee90'],
                    speed: 0.5
                },
                screenEffects: {
                    scanlines: true,
                    vignette: true,
                    colorFilter: 'sepia(0.3) hue-rotate(90deg)'
                },
                explosionStyle: 'organic',
                bulletTrails: true
            }
        });
        
        // 設定預設主題
        this.loadTheme(this.defaultTheme);
    }
    
    loadTheme(themeName) {
        const theme = this.themes.get(themeName);
        if (!theme) {
            console.error(`主題 "${themeName}" 不存在，使用預設主題`);
            return this.loadDefaultTheme();
        }
        
        try {
            this.currentTheme = theme;

            
            // 觸發主題變更事件
            this.onThemeChanged(theme);
            
            return true;
        } catch (error) {
            console.error(`主題載入失敗: ${themeName}`, error);
            return this.loadDefaultTheme();
        }
    }
    
    loadDefaultTheme() {
        if (this.currentTheme && this.currentTheme.name === this.defaultTheme) {
            return true; // 已經是預設主題
        }
        
        const defaultTheme = this.themes.get(this.defaultTheme);
        if (defaultTheme) {
            this.currentTheme = defaultTheme;
            this.onThemeChanged(defaultTheme);

            return true;
        }
        
        console.error('無法載入預設主題');
        return false;
    }
    
    getCurrentTheme() {
        return this.currentTheme;
    }
    
    getThemeNames() {
        return Array.from(this.themes.keys());
    }
    
    getThemeDisplayNames() {
        return Array.from(this.themes.values()).map(theme => ({
            name: theme.name,
            displayName: theme.displayName
        }));
    }
    
    getThemeAssets() {
        if (!this.currentTheme) {
            return null;
        }
        
        return {
            colors: this.currentTheme.colors,
            characters: this.currentTheme.characters,
            effects: this.currentTheme.effects
        };
    }
    
    getCharactersByTheme(themeName = null) {
        const theme = themeName ? this.themes.get(themeName) : this.currentTheme;
        return theme ? theme.characters : [];
    }
    
    getCharacterById(characterId, themeName = null) {
        const characters = this.getCharactersByTheme(themeName);
        return characters.find(char => char.id === characterId) || null;
    }
    
    onThemeChanged(theme) {
        // 主題變更時的回調函式
        this.updateCSSVariables(theme);
        
        // 初始化主題視覺效果
        themeVisualEffects.initializeThemeEffects(theme);
        
        // 觸發自定義事件
        const event = new CustomEvent('themeChanged', {
            detail: { theme: theme }
        });
        document.dispatchEvent(event);
    }
    
    updateCSSVariables(theme) {
        const root = document.documentElement;
        const colors = theme.colors;
        
        root.style.setProperty('--theme-primary', colors.ui);
        root.style.setProperty('--theme-accent', colors.uiAccent);
        root.style.setProperty('--theme-background', colors.background);
        root.style.setProperty('--theme-player', colors.player);
        root.style.setProperty('--theme-enemy', colors.enemy);
    }
    
    // 主題預覽功能
    getThemePreview(themeName) {
        const theme = this.themes.get(themeName);
        if (!theme) {
            return null;
        }
        
        return {
            name: theme.name,
            displayName: theme.displayName,
            colors: {
                primary: theme.colors.ui,
                accent: theme.colors.uiAccent,
                background: theme.colors.background
            },
            characterCount: theme.characters.length
        };
    }
    
    // 驗證主題配置
    validateTheme(theme) {
        const requiredFields = ['name', 'displayName', 'colors', 'characters'];
        const requiredColors = ['background', 'player', 'enemy', 'bullet', 'ui'];
        
        // 檢查必要欄位
        for (const field of requiredFields) {
            if (!theme[field]) {
                throw new Error(`主題缺少必要欄位: ${field}`);
            }
        }
        
        // 檢查必要顏色
        for (const color of requiredColors) {
            if (!theme.colors[color]) {
                throw new Error(`主題缺少必要顏色: ${color}`);
            }
        }
        
        // 檢查角色配置
        if (!Array.isArray(theme.characters) || theme.characters.length === 0) {
            throw new Error('主題必須包含至少一個角色');
        }
        
        return true;
    }
}