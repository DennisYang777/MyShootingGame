// 主題選擇場景類別
class ThemeSelectionScene extends BaseScene {
    constructor() {
        super();
        this.selectedThemeIndex = 0;
        this.themes = [];
        this.stars = [];
        this.previewTimer = 0;
        this.initBackgroundStars();
    }
    
    enter() {
        document.getElementById('gameInfo').style.display = 'none';
        document.getElementById('controls').style.display = 'none';
        gameOverElement.style.display = 'none';
        
        // 獲取可用主題
        this.themes = themeSystem.getThemeDisplayNames();
        
        // 設定當前選中的主題索引
        const currentTheme = this.sceneManager.gameState.selectedTheme;
        this.selectedThemeIndex = this.themes.findIndex(theme => theme.name === currentTheme);
        if (this.selectedThemeIndex === -1) {
            this.selectedThemeIndex = 0;
        }
        
        this.createThemeSelectionHTML();
    }
    
    exit() {
        document.getElementById('gameInfo').style.display = 'block';
        document.getElementById('controls').style.display = 'block';
        
        this.removeThemeSelectionHTML();
    }
    
    createThemeSelectionHTML() {
        // 檢查是否已存在主題選擇頁面元素
        if (document.getElementById('themeSelectionPage')) {
            return;
        }
        
        // 創建主題選擇頁面容器
        const themePage = document.createElement('div');
        themePage.id = 'themeSelectionPage';
        themePage.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            color: white;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            font-family: Arial, sans-serif;
            z-index: 1000;
        `;
        
        // 創建內容容器
        const content = document.createElement('div');
        content.style.cssText = `
            text-align: center;
            max-width: 800px;
            padding: 20px;
        `;
        
        // 頁面標題
        const title = document.createElement('h1');
        title.textContent = '選擇遊戲主題';
        title.style.cssText = `
            font-size: 2.5em;
            margin-bottom: 30px;
            color: #00ff00;
            text-shadow: 0 0 10px #00ff00;
        `;
        
        // 主題選擇容器
        const themeContainer = document.createElement('div');
        themeContainer.id = 'themeContainer';
        themeContainer.style.cssText = `
            display: flex;
            justify-content: center;
            gap: 30px;
            margin-bottom: 40px;
            flex-wrap: wrap;
        `;
        
        // 創建主題選項
        this.themes.forEach((theme, index) => {
            const themeOption = this.createThemeOption(theme, index);
            themeContainer.appendChild(themeOption);
        });
        
        // 控制說明
        const instructions = document.createElement('div');
        instructions.style.cssText = `
            margin-bottom: 30px;
            font-size: 1.1em;
            color: #cccccc;
        `;
        instructions.innerHTML = `
            <p>使用 ← → 方向鍵或 A D 鍵選擇主題</p>
            <p>按 ENTER 鍵確認選擇，按 ESC 鍵返回</p>
        `;
        
        // 確認按鈕
        const confirmButton = document.createElement('button');
        confirmButton.textContent = '確認選擇';
        confirmButton.id = 'confirmThemeButton';
        confirmButton.style.cssText = `
            font-size: 1.3em;
            padding: 12px 25px;
            background: linear-gradient(45deg, #00ff00, #00cc00);
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0, 255, 0, 0.3);
            transition: all 0.3s ease;
            margin-right: 15px;
        `;
        
        // 返回按鈕
        const backButton = document.createElement('button');
        backButton.textContent = '返回';
        backButton.id = 'backFromThemeButton';
        backButton.style.cssText = `
            font-size: 1.3em;
            padding: 12px 25px;
            background: linear-gradient(45deg, #666666, #444444);
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            transition: all 0.3s ease;
        `;
        
        // 按鈕事件
        confirmButton.addEventListener('click', () => {
            this.confirmThemeSelection();
        });
        
        backButton.addEventListener('click', () => {
            this.goBack();
        });
        
        // 按鈕容器
        const buttonContainer = document.createElement('div');
        buttonContainer.appendChild(confirmButton);
        buttonContainer.appendChild(backButton);
        
        // 組裝頁面結構
        content.appendChild(title);
        content.appendChild(themeContainer);
        content.appendChild(instructions);
        content.appendChild(buttonContainer);
        
        themePage.appendChild(content);
        document.body.appendChild(themePage);
        
        // 初始化選中狀態
        this.updateThemeSelection();
    }
    
    createThemeOption(theme, index) {
        const option = document.createElement('div');
        option.className = 'theme-option';
        option.dataset.index = index;
        option.style.cssText = `
            width: 200px;
            height: 150px;
            border: 3px solid transparent;
            border-radius: 10px;
            padding: 15px;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        `;
        
        // 獲取主題預覽
        const preview = themeSystem.getThemePreview(theme.name);
        if (preview) {
            // 設定主題預覽背景
            option.style.background = `linear-gradient(135deg, ${preview.colors.background}, ${preview.colors.primary})`;
        }
        
        // 主題名稱
        const themeName = document.createElement('h3');
        themeName.textContent = theme.displayName;
        themeName.style.cssText = `
            margin: 0 0 10px 0;
            font-size: 1.2em;
            color: white;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
        `;
        
        // 主題描述
        const themeDesc = document.createElement('p');
        themeDesc.textContent = `${preview ? preview.characterCount : 3} 個角色`;
        themeDesc.style.cssText = `
            margin: 0;
            font-size: 0.9em;
            color: #cccccc;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
        `;
        
        // 預覽指示器
        const previewIndicator = document.createElement('div');
        previewIndicator.style.cssText = `
            position: absolute;
            bottom: 10px;
            right: 10px;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: ${preview ? preview.colors.accent : '#ffffff'};
            box-shadow: 0 0 10px ${preview ? preview.colors.accent : '#ffffff'};
        `;
        
        // 點擊事件
        option.addEventListener('click', () => {
            this.selectedThemeIndex = index;
            this.updateThemeSelection();
            this.previewTheme(theme.name);
        });
        
        option.appendChild(themeName);
        option.appendChild(themeDesc);
        option.appendChild(previewIndicator);
        
        return option;
    }
    
    removeThemeSelectionHTML() {
        const themePage = document.getElementById('themeSelectionPage');
        if (themePage) {
            themePage.remove();
        }
    }
    
    updateThemeSelection() {
        const options = document.querySelectorAll('.theme-option');
        options.forEach((option, index) => {
            if (index === this.selectedThemeIndex) {
                option.style.borderColor = '#00ff00';
                option.style.boxShadow = '0 0 20px rgba(0, 255, 0, 0.5)';
                option.style.transform = 'scale(1.05)';
            } else {
                option.style.borderColor = 'transparent';
                option.style.boxShadow = 'none';
                option.style.transform = 'scale(1)';
            }
        });
    }
    
    previewTheme(themeName) {
        // 暫時切換主題以預覽效果
        themeSystem.loadTheme(themeName);
    }
    
    confirmThemeSelection() {
        const selectedTheme = this.themes[this.selectedThemeIndex];
        if (selectedTheme) {
            // 確認主題選擇並保存到設定
            this.sceneManager.setTheme(selectedTheme.name, true);

            
            // 返回到介紹頁面或遊戲
            this.sceneManager.switchScene('introduction');
        }
    }
    
    goBack() {
        // 恢復之前的主題
        this.sceneManager.setTheme(this.sceneManager.gameState.selectedTheme);
        
        // 返回上一個場景
        this.sceneManager.goToPreviousScene();
    }
    
    initBackgroundStars() {
        this.stars = [];
        for (let i = 0; i < 30; i++) {
            this.stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speed: Math.random() * 1 + 0.5,
                opacity: Math.random() * 0.6 + 0.2
            });
        }
    }
    
    update() {
        // 更新預覽計時器
        this.previewTimer += 0.05;
        
        // 更新背景星星
        this.stars.forEach(star => {
            star.y += star.speed;
            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
        });
    }
    
    draw() {
        // 清除畫布
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 繪製當前主題的背景
        const theme = themeSystem.getCurrentTheme();
        if (theme && theme.colors.backgroundGradient) {
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, theme.colors.backgroundGradient.start);
            gradient.addColorStop(1, theme.colors.backgroundGradient.end);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else if (theme) {
            ctx.fillStyle = theme.colors.background;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        
        // 繪製背景星星
        this.drawBackgroundStars();
    }
    
    drawBackgroundStars() {
        const theme = themeSystem.getCurrentTheme();
        const starColor = theme ? theme.colors.stars : '#ffffff';
        
        this.stars.forEach(star => {
            ctx.globalAlpha = star.opacity;
            ctx.fillStyle = starColor;
            ctx.fillRect(star.x, star.y, star.size, star.size);
        });
        ctx.globalAlpha = 1;
    }
    
    handleInput(event) {
        if (event.type === 'keydown') {
            switch (event.code) {
                case 'ArrowLeft':
                case 'KeyA':
                    this.selectedThemeIndex = Math.max(0, this.selectedThemeIndex - 1);
                    this.updateThemeSelection();
                    this.previewTheme(this.themes[this.selectedThemeIndex].name);
                    break;
                    
                case 'ArrowRight':
                case 'KeyD':
                    this.selectedThemeIndex = Math.min(this.themes.length - 1, this.selectedThemeIndex + 1);
                    this.updateThemeSelection();
                    this.previewTheme(this.themes[this.selectedThemeIndex].name);
                    break;
                    
                case 'Enter':
                    this.confirmThemeSelection();
                    break;
                    
                case 'Escape':
                    this.goBack();
                    break;
            }
        }
    }
}