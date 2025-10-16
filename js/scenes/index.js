// 場景索引檔案 - 提供所有場景類別的統一入口點

const SceneClasses = {
    BaseScene,
    GameScene,
    IntroductionScene,
    ThemeSelectionScene,
    CharacterSelectionScene
};

// 場景註冊輔助函數
function registerAllScenes(sceneManager) {
    sceneManager.registerScene('introduction', new IntroductionScene());
    sceneManager.registerScene('themeSelection', new ThemeSelectionScene());
    sceneManager.registerScene('characterSelection', new CharacterSelectionScene());
    sceneManager.registerScene('game', new GameScene());
}