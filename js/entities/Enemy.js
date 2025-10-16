// 敵人類別
class Enemy {
    constructor() {
        this.x = Math.random() * (canvas.width - 40);
        this.y = -40;
        this.width = 40;
        this.height = 30;
        this.speed = 2 + Math.random() * 3;
        this.shootTimer = Math.random() * 120;
        
        // 血量系統
        this.maxHealth = 3; // 敵人最大血量
        this.currentHealth = this.maxHealth; // 當前血量
        
        // 從主題系統獲取顏色
        const theme = themeSystem.getCurrentTheme();
        this.color = theme ? theme.colors.enemy : '#ff0000';
        this.accentColor = theme ? theme.colors.enemyAccent : '#ffffff';
        
        // 血量條實例
        this.healthBar = null;
    }
    
    update(timeSlowMultiplier = 1.0) {
        // 應用時間減緩效果
        this.y += this.speed * timeSlowMultiplier;
        
        // 更新血量條位置
        if (this.healthBar) {
            this.healthBar.update(this.currentHealth, this.maxHealth);
        }
    }
    
    takeDamage(damage = 1) {
        this.currentHealth -= damage;
        
        // 確保血量不會低於 0
        if (this.currentHealth < 0) {
            this.currentHealth = 0;
        }
        
        // 創建血量條（如果還沒有的話）
        if (!this.healthBar && this.currentHealth < this.maxHealth) {
            this.healthBar = new HealthBar(this);
        }
        
        return this.currentHealth;
    }
    
    isDead() {
        return this.currentHealth <= 0;
    }
    
    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // 繪製敵人細節
        ctx.fillStyle = this.accentColor;
        ctx.fillRect(this.x + 5, this.y + 5, 5, 5);
        ctx.fillRect(this.x + 30, this.y + 5, 5, 5);
        
        // 繪製血量條
        if (this.healthBar) {
            this.healthBar.draw(ctx);
        }
    }
    
    isOffScreen() {
        return this.y > canvas.height;
    }
}