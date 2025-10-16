# 設計文件

## 概述

增強版太空射擊遊戲將在現有遊戲基礎上新增多個核心功能模組，包括介紹頁面系統、敵人血量顯示、主題切換、角色選擇和強化道具系統。設計採用模組化架構，確保新功能與現有系統的無縫整合。

## 架構

### 整體架構模式

```
遊戲應用程式
├── 狀態管理層 (GameStateManager)
├── 場景管理層 (SceneManager)
├── 主題系統 (ThemeSystem)
├── 角色系統 (CharacterSystem)
├── UI 管理層 (UIManager)
├── 遊戲邏輯層 (GameLogic)
└── 渲染層 (RenderEngine)
```

### 模組化設計原則

- **單一職責**: 每個模組負責特定功能
- **低耦合**: 模組間透過事件系統通訊
- **高內聚**: 相關功能集中在同一模組
- **可擴展**: 支援未來新增更多主題和道具

## 元件和介面

### 1. 場景管理系統 (SceneManager)

```javascript
class SceneManager {
    constructor()
    switchScene(sceneName)
    getCurrentScene()
    registerScene(name, scene)
}

// 場景類型
- IntroductionScene: 介紹頁面
- MenuScene: 主選單（主題/角色選擇）
- GameScene: 遊戲主畫面
- GameOverScene: 遊戲結束畫面
```

### 2. 主題系統 (ThemeSystem)

```javascript
class ThemeSystem {
    constructor()
    loadTheme(themeName)
    getCurrentTheme()
    getThemeAssets()
}

// 主題配置結構
ThemeConfig = {
    name: string,
    colors: {
        background: string,
        player: string,
        enemy: string,
        bullet: string,
        ui: string
    },
    sprites: {
        player: ImageData,
        enemy: ImageData,
        background: ImageData
    },
    sounds: {
        shoot: AudioData,
        explosion: AudioData
    }
}
```

### 3. 角色系統 (CharacterSystem)

```javascript
class CharacterSystem {
    constructor()
    selectCharacter(characterId)
    getCurrentCharacter()
    getCharacterStats()
}

// 角色配置結構
CharacterConfig = {
    id: string,
    name: string,
    sprite: ImageData,
    stats: {
        speed: number,
        fireRate: number,
        health: number
    }
}
```

### 4. 敵人血量顯示系統 (HealthDisplaySystem)

```javascript
class HealthBar {
    constructor(enemy)
    update(currentHealth, maxHealth)
    draw(ctx)
    isVisible()
}

class Enemy {
    // 擴展現有 Enemy 類別
    maxHealth: number
    currentHealth: number
    healthBar: HealthBar
    
    takeDamage(damage)
    isDead()
}
```

### 5. 強化道具系統 (PowerUpSystem)

```javascript
class PowerUpSystem {
    constructor()
    spawnPowerUp()
    applyPowerUp(type, player)
    updateActivePowerUps()
}

class PowerUp {
    constructor(type, x, y)
    update()
    draw(ctx)
    isCollected()
}

// 道具類型定義
PowerUpTypes = {
    RAPID_FIRE: "rapid_fire",
    SPREAD_SHOT: "spread_shot",
    SHIELD: "shield",
    TIME_SLOW: "time_slow",
    MULTI_SHOT: "multi_shot",
    PIERCING_SHOT: "piercing_shot"
}
```

### 6. UI 管理系統 (UIManager)

```javascript
class UIManager {
    constructor()
    showIntroduction()
    showThemeSelection()
    showCharacterSelection()
    updateGameUI()
    showPowerUpNotification(powerUp)
}
```

## 資料模型

### 遊戲狀態模型

```javascript
GameState = {
    currentScene: string,
    selectedTheme: string,
    selectedCharacter: string,
    score: number,
    lives: number,
    gameRunning: boolean,
    activePowerUps: Array<ActivePowerUp>,
    settings: {
        showIntroduction: boolean,
        volume: number
    }
}
```

### 主題資料模型

```javascript
// 假面騎士主題
KamenRiderTheme = {
    name: "kamen_rider",
    displayName: "假面騎士",
    colors: {
        background: "#1a1a2e",
        player: "#e94560",
        enemy: "#16213e",
        bullet: "#f39c12",
        ui: "#e94560"
    },
    characters: [
        { id: "rider1", name: "假面騎士1號", sprite: "rider1.png" },
        { id: "rider2", name: "假面騎士2號", sprite: "rider2.png" },
        { id: "rider3", name: "假面騎士電王", sprite: "rider3.png" }
    ]
}

// 超人力霸王主題
UltramanTheme = {
    name: "ultraman",
    displayName: "超人力霸王",
    colors: {
        background: "#0f3460",
        player: "#e94560",
        enemy: "#533483",
        bullet: "#f5f3f4",
        ui: "#e94560"
    },
    characters: [
        { id: "ultra1", name: "初代超人", sprite: "ultra1.png" },
        { id: "ultra2", name: "超人七號", sprite: "ultra2.png" },
        { id: "ultra3", name: "超人泰羅", sprite: "ultra3.png" }
    ]
}

// 哥吉拉主題
GodzillaTheme = {
    name: "godzilla",
    displayName: "哥吉拉",
    colors: {
        background: "#2d4a22",
        player: "#8fbc8f",
        enemy: "#654321",
        bullet: "#32cd32",
        ui: "#8fbc8f"
    },
    characters: [
        { id: "mecha1", name: "機械哥吉拉", sprite: "mecha1.png" },
        { id: "mecha2", name: "基多拉", sprite: "mecha2.png" },
        { id: "mecha3", name: "摩斯拉", sprite: "mecha3.png" }
    ]
}
```

### 強化道具資料模型

```javascript
PowerUpDefinitions = {
    RAPID_FIRE: {
        name: "急速射擊",
        description: "射擊速度提升 300%",
        duration: 8000,
        icon: "rapid_fire_icon.png",
        effect: { fireRate: 0.3 }
    },
    SPREAD_SHOT: {
        name: "散彈射擊",
        description: "同時發射 5 發子彈",
        duration: 10000,
        icon: "spread_shot_icon.png",
        effect: { bulletCount: 5, spreadAngle: 30 }
    },
    SHIELD: {
        name: "能量護盾",
        description: "免疫 3 次傷害",
        duration: -1, // 直到護盾耗盡
        icon: "shield_icon.png",
        effect: { shieldHits: 3 }
    },
    TIME_SLOW: {
        name: "時間減緩",
        description: "敵人移動速度減少 70%",
        duration: 6000,
        icon: "time_slow_icon.png",
        effect: { enemySpeedMultiplier: 0.3 }
    },
    MULTI_SHOT: {
        name: "多重鎖定",
        description: "子彈自動追蹤最近的敵人",
        duration: 12000,
        icon: "multi_shot_icon.png",
        effect: { homingBullets: true }
    },
    PIERCING_SHOT: {
        name: "穿透射擊",
        description: "子彈可穿透多個敵人",
        duration: 15000,
        icon: "piercing_shot_icon.png",
        effect: { piercingBullets: true, maxPiercing: 3 }
    }
}
```

## 錯誤處理

### 資源載入錯誤處理

```javascript
class ResourceManager {
    async loadThemeAssets(themeName) {
        try {
            // 載入主題資源
        } catch (error) {
            console.error(`主題載入失敗: ${themeName}`, error);
            // 回退到預設主題
            return this.loadDefaultTheme();
        }
    }
}
```

### 遊戲狀態錯誤處理

- 無效場景切換時回到主選單
- 主題載入失敗時使用預設主題
- 角色選擇錯誤時使用預設角色
- 強化道具效果異常時安全移除

### 效能錯誤處理

- 粒子系統物件池管理
- 強化道具生成頻率限制
- 記憶體洩漏防護機制

## 測試策略

### 單元測試重點

1. **主題系統測試**
   - 主題切換功能
   - 資源載入驗證
   - 顏色配置正確性

2. **角色系統測試**
   - 角色選擇邏輯
   - 角色屬性應用
   - 角色外觀渲染

3. **強化道具系統測試**
   - 道具生成機制
   - 道具效果應用
   - 道具持續時間管理

4. **敵人血量系統測試**
   - 血量條顯示邏輯
   - 傷害計算正確性
   - 血量條視覺更新

### 整合測試重點

1. **場景切換流程**
   - 介紹頁面 → 主選單 → 遊戲
   - 設定保存和載入
   - 跨場景資料傳遞

2. **主題和角色整合**
   - 主題切換時角色外觀更新
   - 不同主題下的遊戲體驗
   - 設定持久化

3. **遊戲玩法整合**
   - 強化道具與遊戲機制互動
   - 敵人血量與戰鬥系統
   - UI 更新與遊戲狀態同步

### 使用者體驗測試

1. **介紹頁面有效性**
   - 新玩家理解度測試
   - 控制說明清晰度
   - 頁面導航流暢性

2. **主題和角色選擇**
   - 選擇介面直觀性
   - 預覽功能實用性
   - 設定保存可靠性

3. **強化道具體驗**
   - 道具效果明顯度
   - 說明文字清楚度
   - 視覺回饋充分性