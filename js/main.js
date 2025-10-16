// 主要初始化檔案 - 創建全域實例和遊戲初始化
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const livesElement = document.getElementById('lives');
const gameOverElement = document.getElementById('gameOver');
const finalScoreElement = document.getElementById('finalScore');

// 全域系統實例
const themeSystem = new ThemeSystem();
const themeVisualEffects = new ThemeVisualEffects();
const settingsManager = new SettingsManager();
const performanceMonitor = new PerformanceMonitor();
const characterSystem = new CharacterSystem();
const powerUpSystem = new PowerUpSystem();
const powerUpUIManager = new PowerUpUIManager();
const sceneManager = new SceneManager();

powerUpUIManager.powerUpDefinitions = powerUpSystem.powerUpDefinitions;
function restartGame() {
    const currentScene = sceneManager.getCurrentScene();
    if (currentScene && currentScene instanceof GameScene) {
        currentScene.restart();
    } else {
        // 如果不在遊戲場景，切換到遊戲場景
        sceneManager.switchScene('game');
    }
}

// 遊戲主循環
function gameLoop() {
    try {
        // 更新場景管理器
        sceneManager.update();
        
        // 繪製場景
        sceneManager.draw();
    } catch (error) {
        console.error('遊戲循環錯誤:', error);
        // 嘗試恢復到安全狀態
        if (sceneManager.getCurrentScene()) {
            sceneManager.switchScene('introduction');
        }
    }
    
    requestAnimationFrame(gameLoop);
}

// 系統整合驗證函數
function validateSystemIntegration() {
    const requiredSystems = [
        { name: 'themeSystem', instance: themeSystem },
        { name: 'characterSystem', instance: characterSystem },
        { name: 'settingsManager', instance: settingsManager },
        { name: 'powerUpSystem', instance: powerUpSystem },
        { name: 'sceneManager', instance: sceneManager }
    ];
    
    for (const system of requiredSystems) {
        if (!system.instance) {
            console.error(`系統未正確初始化: ${system.name}`);
            return false;
        }
    }
    
    const currentTheme = themeSystem.getCurrentTheme();
    if (!currentTheme) {
        console.error('主題系統未載入預設主題');
        return false;
    }
    
    const currentCharacter = characterSystem.getCurrentCharacter();
    if (!currentCharacter) {
        console.error('角色系統未載入預設角色');
        return false;
    }
    return true;
}

// 初始化遊戲
function initGame() {
    try {
        // 驗證系統整合
        if (!validateSystemIntegration()) {
            throw new Error('系統整合驗證失敗');
        }
        
        // 載入保存的設定
        const savedTheme = settingsManager.getSetting('selectedTheme');
        const savedCharacter = settingsManager.getSetting('selectedCharacter');
        
        if (savedTheme) {
            sceneManager.setTheme(savedTheme);
        }
        
        if (savedCharacter) {
            sceneManager.setCharacter(savedCharacter);
        }
        
        // 註冊所有場景
        sceneManager.registerScene('introduction', new IntroductionScene());
        sceneManager.registerScene('themeSelection', new ThemeSelectionScene());
        sceneManager.registerScene('characterSelection', new CharacterSelectionScene());
        sceneManager.registerScene('game', new GameScene());
        
        // 設定鍵盤事件監聽
        document.addEventListener('keydown', (event) => {
            sceneManager.handleInput(event);
        });
        
        document.addEventListener('keyup', (event) => {
            sceneManager.handleInput(event);
        });
        
        // 檢查是否應該顯示介紹頁面
        const showIntroduction = settingsManager.getSetting('showIntroduction');
        if (showIntroduction) {
            sceneManager.switchScene('introduction');
        } else {
            sceneManager.switchScene('game');
        }
        
        // 啟動遊戲循環
        gameLoop();
        
    } catch (error) {
        console.error('遊戲初始化失敗:', error);
        alert('遊戲初始化失敗，請重新整理頁面');
    }
}

// 添加重置遊戲功能，可以回到介紹頁面
function resetToIntroduction() {
    // 重置遊戲狀態
    sceneManager.gameState.score = 0;
    sceneManager.gameState.lives = 3;
    
    // 切換到介紹頁面
    sceneManager.switchScene('introduction');
}

try {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initGame);
    } else {
        initGame();
    }
} catch (error) {
    console.error('遊戲啟動失敗:', error);
}