// 血量條類別
class HealthBar {
    constructor(enemy) {
        this.enemy = enemy;
        this.width = enemy.width;
        this.height = 4;
        this.offsetY = -8; // 血量條在敵人上方的偏移
        this.visible = false;
        
        // 從主題系統獲取顏色
        const theme = themeSystem.getCurrentTheme();
        this.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        this.healthColor = theme ? theme.colors.ui : '#00ff00';
        this.damageColor = '#ff0000';
        this.borderColor = theme ? theme.colors.uiAccent : '#ffffff';
    }
    
    update(currentHealth, maxHealth) {
        // 只有在敵人受傷時才顯示血量條
        this.visible = currentHealth < maxHealth;
        
        // 更新血量條位置跟隨敵人
        this.x = this.enemy.x;
        this.y = this.enemy.y + this.offsetY;
        
        // 計算血量百分比
        this.healthPercentage = Math.max(0, currentHealth / maxHealth);
    }
    
    draw(ctx) {
        if (!this.visible) return;
        
        // 繪製血量條背景
        ctx.fillStyle = this.backgroundColor;
        ctx.fillRect(this.x - 1, this.y - 1, this.width + 2, this.height + 2);
        
        // 繪製血量條邊框
        ctx.strokeStyle = this.borderColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x - 1, this.y - 1, this.width + 2, this.height + 2);
        
        // 繪製損失的血量（紅色背景）
        ctx.fillStyle = this.damageColor;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // 繪製當前血量
        const healthWidth = this.width * this.healthPercentage;
        if (healthWidth > 0) {
            // 根據血量百分比調整顏色
            if (this.healthPercentage > 0.6) {
                ctx.fillStyle = this.healthColor;
            } else if (this.healthPercentage > 0.3) {
                ctx.fillStyle = '#ffaa00'; // 橙色
            } else {
                ctx.fillStyle = '#ff4444'; // 紅色
            }
            
            ctx.fillRect(this.x, this.y, healthWidth, this.height);
        }
        
        // 添加血量條光澤效果
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.height);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(this.x, this.y, healthWidth, this.height);
    }
    
    isVisible() {
        return this.visible;
    }
}