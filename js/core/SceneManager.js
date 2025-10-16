// 場景管理系統
class SceneManager {
    constructor() {
        this.scenes = new Map();
        this.currentScene = null;
        this.gameState = {
            score: 0,
            lives: 3,
            keys: {},
            selectedTheme: 'kamen_rider', // 預設主題，稍後會被設定管理器更新
            selectedCharacter: 'rider1', // 預設角色，稍後會被設定管理器更新
            settings: {
                showIntroduction: true,
                volume: 1.0
            },
            sceneHistory: [],
            visitedScenes: new Set()
        };
    }
    
    registerScene(name, scene) {
        this.scenes.set(name, scene);
        scene.sceneManager = this;
    }
    
    switchScene(sceneName, transitionData = null) {
        const newScene = this.scenes.get(sceneName);
        if (!newScene) {
            console.error(`場景 "${sceneName}" 不存在`);
            return false;
        }
        
        // 執行當前場景的退出邏輯
        if (this.currentScene) {
            this.currentScene.exit();
        }
        
        // 記錄場景歷史
        if (this.currentScene) {
            this.gameState.sceneHistory.push(this.currentScene.constructor.name);
        }
        
        // 切換到新場景
        const previousScene = this.currentScene;
        this.currentScene = newScene;
        
        // 標記場景為已訪問
        this.gameState.visitedScenes.add(sceneName);
        
        // 執行新場景的進入邏輯
        this.currentScene.enter(transitionData, previousScene);
        

        return true;
    }
    
    getCurrentScene() {
        return this.currentScene;
    }
    
    update() {
        if (this.currentScene) {
            this.currentScene.update();
        }
        
        // 更新效能監控
        performanceMonitor.update();
    }
    
    draw() {
        if (this.currentScene) {
            this.currentScene.draw();
        }
    }
    
    handleInput(event) {
        if (this.currentScene && this.currentScene.handleInput) {
            this.currentScene.handleInput(event);
        }
    }
    
    goToPreviousScene() {
        if (this.gameState.sceneHistory.length > 0) {
            const previousSceneName = this.gameState.sceneHistory.pop();
            // 找到對應的場景名稱
            for (const [name, scene] of this.scenes) {
                if (scene.constructor.name === previousSceneName) {
                    this.switchScene(name);
                    break;
                }
            }
        }
    }
    
    hasVisitedScene(sceneName) {
        return this.gameState.visitedScenes.has(sceneName);
    }
    
    setTheme(themeName, saveToSettings = false) {
        if (themeSystem.loadTheme(themeName)) {
            this.gameState.selectedTheme = themeName;
            
            // 只有在明確要求時才保存到設定（避免無限遞迴）
            if (saveToSettings) {
                settingsManager.setSetting('selectedTheme', themeName);
            }
            
            // 重新初始化角色系統以更新角色配置
            characterSystem.initializeCharacters();
            
            // 如果當前在遊戲場景，重新應用主題顏色和角色屬性
            if (this.currentScene && this.currentScene instanceof GameScene) {
                this.currentScene.applyThemeColors();
                this.currentScene.applyCharacterStats();
            }
            
            return true;
        }
        return false;
    }
    
    setCharacter(characterId, saveToSettings = false) {
        if (characterSystem.selectCharacter(characterId)) {
            this.gameState.selectedCharacter = characterId;
            
            // 只有在明確要求時才保存到設定（避免無限遞迴）
            if (saveToSettings) {
                settingsManager.setSetting('selectedCharacter', characterId);
            }
            
            // 如果當前在遊戲場景，重新應用角色屬性
            if (this.currentScene && this.currentScene instanceof GameScene) {
                this.currentScene.applyCharacterStats();
            }
            
            return true;
        }
        return false;
    }
    
    getAvailableCharacters() {
        return characterSystem.getCurrentThemeCharacters();
    }
    
    getAvailableThemes() {
        return themeSystem.getThemeDisplayNames();
    }
}