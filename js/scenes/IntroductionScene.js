// 介紹場景類別
class IntroductionScene extends BaseScene {
    constructor() {
        super();
        this.showStartButton = true;
        this.buttonPulse = 0;
        this.stars = [];
        this.initBackgroundStars();
    }
    
    enter() {
        document.getElementById('gameInfo').style.display = 'none';
        document.getElementById('controls').style.display = 'none';
        gameOverElement.style.display = 'none';
        
        this.createIntroductionHTML();
    }
    
    exit() {
        document.getElementById('gameInfo').style.display = 'block';
        document.getElementById('controls').style.display = 'block';
        
        this.removeIntroductionHTML();
    }
    
    createIntroductionHTML() {
        // 檢查是否已存在介紹頁面元素
        if (document.getElementById('introductionPage')) {
            return;
        }
        
        // 創建介紹頁面容器
        const introPage = document.createElement('div');
        introPage.id = 'introductionPage';
        introPage.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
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
            max-width: 600px;
            padding: 20px;
        `;
        
        // 遊戲標題
        const title = document.createElement('h1');
        title.textContent = '太空射擊遊戲';
        title.style.cssText = `
            font-size: 3em;
            margin-bottom: 30px;
            color: #00ff00;
            text-shadow: 0 0 10px #00ff00;
        `;
        
        // 遊戲目標說明
        const objectiveSection = document.createElement('div');
        objectiveSection.style.marginBottom = '30px';
        
        const objectiveTitle = document.createElement('h2');
        objectiveTitle.textContent = '遊戲目標';
        objectiveTitle.style.cssText = `
            font-size: 1.5em;
            margin-bottom: 15px;
            color: #ffff00;
        `;
        
        const objectiveList = document.createElement('ul');
        objectiveList.style.cssText = `
            text-align: left;
            font-size: 1.1em;
            line-height: 1.6;
            list-style-type: none;
            padding: 0;
        `;
        
        const objectives = [
            '🎯 消滅所有敵人並獲得最高分數',
            '💥 避免被敵人或敵人子彈擊中',
            '⭐ 生存越久，難度越高，分數越多',
            '🏆 挑戰自己的最高紀錄'
        ];
        
        objectives.forEach(obj => {
            const li = document.createElement('li');
            li.textContent = obj;
            li.style.marginBottom = '8px';
            objectiveList.appendChild(li);
        });
        
        // 遊戲控制說明
        const controlsSection = document.createElement('div');
        controlsSection.style.marginBottom = '30px';
        
        const controlsTitle = document.createElement('h2');
        controlsTitle.textContent = '遊戲控制';
        controlsTitle.style.cssText = `
            font-size: 1.5em;
            margin-bottom: 15px;
            color: #ffff00;
        `;
        
        const controlsList = document.createElement('ul');
        controlsList.style.cssText = `
            text-align: left;
            font-size: 1.1em;
            line-height: 1.6;
            list-style-type: none;
            padding: 0;
        `;
        
        const controls = [
            '⬆️ W 或 ↑ : 向上移動',
            '⬇️ S 或 ↓ : 向下移動', 
            '⬅️ A 或 ← : 向左移動',
            '➡️ D 或 → : 向右移動',
            '🔫 空白鍵 : 射擊'
        ];
        
        controls.forEach(ctrl => {
            const li = document.createElement('li');
            li.textContent = ctrl;
            li.style.marginBottom = '8px';
            controlsList.appendChild(li);
        });
        
        // 開始遊戲按鈕
        const startButton = document.createElement('button');
        startButton.textContent = '開始遊戲';
        startButton.id = 'startGameButton';
        startButton.style.cssText = `
            font-size: 1.5em;
            padding: 15px 30px;
            background: linear-gradient(45deg, #00ff00, #00cc00);
            color: white;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0, 255, 0, 0.3);
            transition: all 0.3s ease;
            margin-top: 20px;
            margin-right: 15px;
        `;
        
        // 主題選擇按鈕
        const themeButton = document.createElement('button');
        themeButton.textContent = '選擇主題';
        themeButton.id = 'selectThemeButton';
        themeButton.style.cssText = `
            font-size: 1.5em;
            padding: 15px 30px;
            background: linear-gradient(45deg, #ff6b6b, #ee5a52);
            color: white;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
            transition: all 0.3s ease;
            margin-top: 20px;
            margin-right: 15px;
        `;
        
        // 角色選擇按鈕
        const characterButton = document.createElement('button');
        characterButton.textContent = '選擇角色';
        characterButton.id = 'selectCharacterButton';
        characterButton.style.cssText = `
            font-size: 1.5em;
            padding: 15px 30px;
            background: linear-gradient(45deg, #4ecdc4, #44a08d);
            color: white;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(78, 205, 196, 0.3);
            transition: all 0.3s ease;
            margin-top: 20px;
        `;
        
        // 按鈕懸停效果
        startButton.addEventListener('mouseenter', () => {
            startButton.style.transform = 'scale(1.05)';
            startButton.style.boxShadow = '0 6px 20px rgba(0, 255, 0, 0.5)';
        });
        
        startButton.addEventListener('mouseleave', () => {
            startButton.style.transform = 'scale(1)';
            startButton.style.boxShadow = '0 4px 15px rgba(0, 255, 0, 0.3)';
        });
        
        themeButton.addEventListener('mouseenter', () => {
            themeButton.style.transform = 'scale(1.05)';
            themeButton.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.5)';
        });
        
        themeButton.addEventListener('mouseleave', () => {
            themeButton.style.transform = 'scale(1)';
            themeButton.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.3)';
        });
        
        characterButton.addEventListener('mouseenter', () => {
            characterButton.style.transform = 'scale(1.05)';
            characterButton.style.boxShadow = '0 6px 20px rgba(78, 205, 196, 0.5)';
        });
        
        characterButton.addEventListener('mouseleave', () => {
            characterButton.style.transform = 'scale(1)';
            characterButton.style.boxShadow = '0 4px 15px rgba(78, 205, 196, 0.3)';
        });
        
        // 按鈕點擊事件
        startButton.addEventListener('click', () => {
            this.startGame();
        });
        
        themeButton.addEventListener('click', () => {
            this.selectTheme();
        });
        
        characterButton.addEventListener('click', () => {
            this.selectCharacter();
        });
        
        // 按鈕容器
        const buttonContainer = document.createElement('div');
        buttonContainer.style.cssText = `
            margin-top: 20px;
        `;
        buttonContainer.appendChild(startButton);
        buttonContainer.appendChild(themeButton);
        buttonContainer.appendChild(characterButton);
        
        // 鍵盤提示
        const keyboardHint = document.createElement('p');
        keyboardHint.textContent = '按 ENTER 開始遊戲，按 T 選擇主題，按 C 選擇角色';
        keyboardHint.style.cssText = `
            margin-top: 15px;
            font-size: 1em;
            color: #cccccc;
            font-style: italic;
        `;
        
        // 組裝頁面結構
        objectiveSection.appendChild(objectiveTitle);
        objectiveSection.appendChild(objectiveList);
        
        controlsSection.appendChild(controlsTitle);
        controlsSection.appendChild(controlsList);
        
        content.appendChild(title);
        content.appendChild(objectiveSection);
        content.appendChild(controlsSection);
        content.appendChild(buttonContainer);
        content.appendChild(keyboardHint);
        
        introPage.appendChild(content);
        document.body.appendChild(introPage);
    }
    
    removeIntroductionHTML() {
        const introPage = document.getElementById('introductionPage');
        if (introPage) {
            introPage.remove();
        }
    }
    
    startGame() {
        // 場景切換到遊戲主畫面
        this.sceneManager.switchScene('game');
    }
    
    selectTheme() {
        // 場景切換到主題選擇頁面
        this.sceneManager.switchScene('themeSelection');
    }
    
    selectCharacter() {
        // 場景切換到角色選擇頁面
        this.sceneManager.switchScene('characterSelection');
    }
    
    initBackgroundStars() {
        this.stars = [];
        for (let i = 0; i < 50; i++) {
            this.stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speed: Math.random() * 1 + 0.5,
                opacity: Math.random() * 0.8 + 0.2
            });
        }
    }
    
    update() {
        // 更新按鈕脈衝效果
        this.buttonPulse += 0.1;
        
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
        
        // 繪製背景漸層
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#000428');
        gradient.addColorStop(1, '#004e92');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // 繪製背景星星
        this.drawBackgroundStars();
    }
    
    drawBackgroundStars() {
        this.stars.forEach(star => {
            ctx.globalAlpha = star.opacity;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(star.x, star.y, star.size, star.size);
        });
        ctx.globalAlpha = 1;
    }
    
    handleInput(event) {
        if (event.type === 'keydown') {
            switch (event.code) {
                case 'Enter':
                    this.startGame();
                    break;
                case 'KeyT':
                    this.selectTheme();
                    break;
                case 'KeyC':
                    this.selectCharacter();
                    break;
            }
        }
    }
}