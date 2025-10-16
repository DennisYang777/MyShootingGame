---
inclusion: always
---

# 專案架構與程式碼結構指南

## 檔案組織架構

### 核心目錄結構
```
js/
├── main.js                 # 主要初始化檔案，全域系統實例
├── core/                   # 核心系統模組
│   ├── SceneManager.js     # 場景管理系統
│   ├── ThemeSystem.js      # 主題系統
│   └── CharacterSystem.js  # 角色系統
├── scenes/                 # 遊戲場景
│   ├── base/BaseScene.js   # 基礎場景類別
│   ├── IntroductionScene.js
│   ├── ThemeSelectionScene.js
│   ├── CharacterSelectionScene.js
│   └── GameScene.js
├── entities/               # 遊戲實體
│   ├── Bullet.js
│   ├── Enemy.js
│   └── HealthBar.js
├── effects/                # 視覺效果
│   ├── Particle.js
│   ├── ThemedParticle.js
│   └── ThemeVisualEffects.js
├── systems/                # 遊戲系統
│   ├── PowerUpSystem.js
│   ├── PowerUpUIManager.js
│   └── powerups/PowerUp.js
└── managers/               # 管理器
    ├── SettingsManager.js
    └── PerformanceMonitor.js
```

## 架構模式

### 場景系統架構
- **BaseScene**: 所有場景的基礎類別，定義標準生命週期方法
- **SceneManager**: 中央場景管理器，處理場景切換和狀態管理
- **場景生命週期**: `enter()` → `update()` → `draw()` → `exit()`

### 系統管理模式
- **全域系統實例**: 在 `main.js` 中創建，供所有模組使用
- **依賴注入**: 系統實例通過 `sceneManager` 屬性注入場景
- **狀態管理**: 遊戲狀態集中在 `sceneManager.gameState`

### 主題與角色系統
- **主題系統**: 管理視覺主題，影響顏色、效果和角色配置
- **角色系統**: 基於當前主題提供角色選擇和屬性
- **動態載入**: 主題和角色變更時自動更新相關系統

## 程式碼慣例

### 類別命名與結構
```javascript
// 類別使用 PascalCase
class GameScene extends BaseScene {
    constructor() {
        super();
        // 初始化屬性
    }
    
    // 生命週期方法
    enter(transitionData, previousScene) {}
    update() {}
    draw() {}
    exit() {}
    
    // 輸入處理
    handleInput(event) {}
}
```

### 系統整合模式
```javascript
// 全域系統實例（在 main.js 中）
const themeSystem = new ThemeSystem();
const sceneManager = new SceneManager();

// 系統註冊和配置
sceneManager.registerScene('game', new GameScene());
```

### 錯誤處理標準
- 使用 try-catch 包裝關鍵操作
- 提供降級機制和錯誤恢復
- 記錄詳細錯誤訊息供除錯

### 效能最佳化原則
- 使用 `requestAnimationFrame` 進行遊戲循環
- 實體生命週期管理防止記憶體洩漏
- 邊界框碰撞檢測優化
- 粒子系統池化管理

## 開發規範

### 新增場景步驟
1. 繼承 `BaseScene` 類別
2. 實作必要的生命週期方法
3. 在 `main.js` 中註冊場景
4. 處理場景間的資料傳遞

### 新增系統步驟
1. 創建系統類別
2. 在 `main.js` 中創建全域實例
3. 透過 `sceneManager` 提供系統存取
4. 實作系統整合驗證

### 主題擴展指南
1. 在 `ThemeSystem.js` 中定義主題配置
2. 更新 `CharacterSystem.js` 中的角色定義
3. 在 `ThemeVisualEffects.js` 中添加視覺效果
4. 測試主題切換功能

### 除錯與監控
- 使用 `PerformanceMonitor` 監控效能
- 透過 `console.log` 記錄系統狀態
- 實作系統整合驗證函數
- 提供錯誤恢復機制