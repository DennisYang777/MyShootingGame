// 基礎場景類別
class BaseScene {
    constructor() {
        this.sceneManager = null;
    }
    
    enter(transitionData = null, previousScene = null) {
    }
    
    exit() {
        // 離開場景時的清理邏輯
    }
    
    update() {
        // 場景更新邏輯
    }
    
    draw() {
        // 場景繪製邏輯
    }
    
    handleInput(event) {
        // 場景輸入處理邏輯
    }
}