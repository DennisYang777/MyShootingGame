// 角色系統
class CharacterSystem {
    constructor() {
        this.characters = new Map();
        this.currentCharacter = null;
        this.defaultCharacter = 'rider1';
        
        // 初始化角色配置
        this.initializeCharacters();
    }
    
    initializeCharacters() {
        // 從主題系統獲取所有角色配置
        const themes = themeSystem.getThemeNames();
        
        themes.forEach(themeName => {
            const themeCharacters = themeSystem.getCharactersByTheme(themeName);
            themeCharacters.forEach(character => {
                // 為每個角色創建完整的配置
                const characterConfig = {
                    id: character.id,
                    name: character.name,
                    theme: themeName,
                    stats: {
                        speed: character.stats.speed,
                        fireRate: character.stats.fireRate,
                        health: character.stats.health
                    },
                    colors: character.colors,
                    // 添加角色特殊能力（可選）
                    abilities: this.getCharacterAbilities(character.id)
                };
                
                this.characters.set(character.id, characterConfig);
            });
        });
        
        // 設定預設角色
        this.selectCharacter(this.defaultCharacter);
    }
    
    getCharacterAbilities(characterId) {
        // 為不同角色定義特殊能力
        const abilities = {
            // 假面騎士主題角色
            'rider1': {
                specialShot: false,
                shieldBonus: 0,
                speedBonus: 0
            },
            'rider2': {
                specialShot: false,
                shieldBonus: 0,
                speedBonus: 1
            },
            'rider3': {
                specialShot: true,
                shieldBonus: 1,
                speedBonus: 0
            },
            
            // 超人力霸王主題角色
            'ultra1': {
                specialShot: false,
                shieldBonus: 0,
                speedBonus: 0
            },
            'ultra2': {
                specialShot: false,
                shieldBonus: 0,
                speedBonus: 2
            },
            'ultra3': {
                specialShot: true,
                shieldBonus: 1,
                speedBonus: 0
            },
            
            // 哥吉拉主題角色
            'mecha1': {
                specialShot: false,
                shieldBonus: 2,
                speedBonus: 0
            },
            'mecha2': {
                specialShot: true,
                shieldBonus: 0,
                speedBonus: 1
            },
            'mecha3': {
                specialShot: false,
                shieldBonus: 0,
                speedBonus: 3
            }
        };
        
        return abilities[characterId] || {
            specialShot: false,
            shieldBonus: 0,
            speedBonus: 0
        };
    }
    
    selectCharacter(characterId) {
        const character = this.characters.get(characterId);
        if (!character) {
            console.error(`角色 "${characterId}" 不存在，使用預設角色`);
            return this.selectDefaultCharacter();
        }
        
        try {
            this.currentCharacter = character;

            
            // 觸發角色變更事件
            this.onCharacterChanged(character);
            
            return true;
        } catch (error) {
            console.error(`角色選擇失敗: ${characterId}`, error);
            return this.selectDefaultCharacter();
        }
    }
    
    selectDefaultCharacter() {
        if (this.currentCharacter && this.currentCharacter.id === this.defaultCharacter) {
            return true; // 已經是預設角色
        }
        
        const defaultCharacter = this.characters.get(this.defaultCharacter);
        if (defaultCharacter) {
            this.currentCharacter = defaultCharacter;
            this.onCharacterChanged(defaultCharacter);

            return true;
        }
        
        console.error('無法載入預設角色');
        return false;
    }
    
    getCurrentCharacter() {
        return this.currentCharacter;
    }
    
    getCharactersByTheme(themeName = null) {
        if (!themeName) {
            // 返回所有角色
            return Array.from(this.characters.values());
        }
        
        // 返回指定主題的角色
        return Array.from(this.characters.values()).filter(char => char.theme === themeName);
    }
    
    getCharacterStats() {
        if (!this.currentCharacter) {
            return null;
        }
        
        return {
            id: this.currentCharacter.id,
            name: this.currentCharacter.name,
            theme: this.currentCharacter.theme,
            stats: { ...this.currentCharacter.stats },
            abilities: { ...this.currentCharacter.abilities }
        };
    }
    
    getCharacterColors() {
        if (!this.currentCharacter) {
            return null;
        }
        
        return { ...this.currentCharacter.colors };
    }
    
    applyCharacterStats(playerObject) {
        if (!this.currentCharacter || !playerObject) {
            return false;
        }
        
        const stats = this.currentCharacter.stats;
        const abilities = this.currentCharacter.abilities;
        
        // 應用基礎屬性
        playerObject.baseSpeed = stats.speed;
        playerObject.speed = stats.speed + abilities.speedBonus;
        playerObject.fireRate = stats.fireRate;
        playerObject.maxHealth = stats.health;
        playerObject.health = stats.health;
        
        // 應用特殊能力
        playerObject.hasSpecialShot = abilities.specialShot;
        playerObject.shieldBonus = abilities.shieldBonus;
        playerObject.speedBonus = abilities.speedBonus;
        
        // 應用角色顏色
        const colors = this.getCharacterColors();
        if (colors) {
            playerObject.primaryColor = colors.primary;
            playerObject.secondaryColor = colors.secondary;
            playerObject.accentColor = colors.accent;
        }
        

        return true;
    }
    
    onCharacterChanged(character) {
        // 角色變更時的回調函式
        
        // 觸發自定義事件
        const event = new CustomEvent('characterChanged', {
            detail: { character: character }
        });
        document.dispatchEvent(event);
        
        // 如果當前在遊戲場景，重新應用角色屬性
        const currentScene = sceneManager.getCurrentScene();
        if (currentScene && currentScene instanceof GameScene) {
            currentScene.applyCharacterStats();
        }
    }
    
    // 角色預覽功能
    getCharacterPreview(characterId) {
        const character = this.characters.get(characterId);
        if (!character) {
            return null;
        }
        
        return {
            id: character.id,
            name: character.name,
            theme: character.theme,
            stats: { ...character.stats },
            colors: { ...character.colors },
            abilities: { ...character.abilities }
        };
    }
    
    // 獲取當前主題的角色選項
    getCurrentThemeCharacters() {
        const currentTheme = themeSystem.getCurrentTheme();
        if (!currentTheme) {
            return [];
        }
        
        return this.getCharactersByTheme(currentTheme.name);
    }
    
    // 驗證角色配置
    validateCharacter(character) {
        const requiredFields = ['id', 'name', 'theme', 'stats', 'colors'];
        const requiredStats = ['speed', 'fireRate', 'health'];
        const requiredColors = ['primary', 'secondary', 'accent'];
        
        // 檢查必要欄位
        for (const field of requiredFields) {
            if (!character[field]) {
                throw new Error(`角色缺少必要欄位: ${field}`);
            }
        }
        
        // 檢查必要屬性
        for (const stat of requiredStats) {
            if (typeof character.stats[stat] !== 'number') {
                throw new Error(`角色缺少必要屬性: ${stat}`);
            }
        }
        
        // 檢查必要顏色
        for (const color of requiredColors) {
            if (!character.colors[color]) {
                throw new Error(`角色缺少必要顏色: ${color}`);
            }
        }
        
        return true;
    }
    
    // 保存角色選擇到本地存儲
    saveCharacterSelection() {
        if (this.currentCharacter) {
            try {
                localStorage.setItem('selectedCharacter', this.currentCharacter.id);

                return true;
            } catch (error) {
                console.error('保存角色選擇失敗:', error);
                return false;
            }
        }
        return false;
    }
    
    // 從本地存儲載入角色選擇
    loadCharacterSelection() {
        try {
            const savedCharacterId = localStorage.getItem('selectedCharacter');
            if (savedCharacterId && this.characters.has(savedCharacterId)) {
                this.selectCharacter(savedCharacterId);

                return true;
            }
        } catch (error) {
            console.error('載入角色選擇失敗:', error);
        }
        return false;
    }
}