// 角色選擇場景類別
class CharacterSelectionScene extends BaseScene {
    constructor() {
        super();
        this.selectedCharacterIndex = 0;
        this.characters = [];
        this.stars = [];
        this.previewTimer = 0;
        this.initBackgroundStars();
    }
    
    enter() {
        document.getElementById('gameInfo').style.display = 'none';
        document.getElementById('controls').style.display = 'none';
        gameOverElement.style.display = 'none';
        
        // 獲取當前主題的可用角色
        this.characters = characterSystem.getCurrentThemeCharacters();
        
        // 設定當前選中的角色索引
        const currentCharacter = characterSystem.getCurrentCharacter();
        if (currentCharacter) {
            this.selectedCharacterIndex = this.characters.findIndex(char => char.id === currentCharacter.id);
            if (this.selectedCharacterIndex === -1) {
                this.selectedCharacterIndex = 0;
            }
        }
        
        this.createCharacterSelectionHTML();
    }
    
    exit() {
        document.getElementById('gameInfo').style.display = 'block';
        document.getElementById('controls').style.display = 'block';
        
        this.removeCharacterSelectionHTML();
    }
    
    createCharacterSelectionHTML() {
        // 檢查是否已存在角色選擇頁面元素
        if (document.getElementById('characterSelectionPage')) {
            return;
        }
        
        // 創建角色選擇頁面容器
        const characterPage = document.createElement('div');
        characterPage.id = 'characterSelectionPage';
        characterPage.style.cssText = `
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
            max-width: 900px;
            padding: 20px;
        `;
        
        // 頁面標題
        const title = document.createElement('h1');
        title.textContent = '選擇角色';
        title.style.cssText = `
            font-size: 2.5em;
            margin-bottom: 30px;
            color: #00ff00;
            text-shadow: 0 0 10px #00ff00;
        `;
        
        // 角色選擇容器
        const characterContainer = document.createElement('div');
        characterContainer.id = 'characterContainer';
        characterContainer.style.cssText = `
            display: flex;
            justify-content: center;
            gap: 30px;
            margin-bottom: 40px;
            flex-wrap: wrap;
        `;
        
        // 創建角色選項
        this.characters.forEach((character, index) => {
            const characterOption = this.createCharacterOption(character, index);
            characterContainer.appendChild(characterOption);
        });
        
        // 控制說明
        const instructions = document.createElement('div');
        instructions.style.cssText = `
            margin-bottom: 30px;
            font-size: 1.1em;
            color: #cccccc;
        `;
        instructions.innerHTML = `
            <p>使用 ← → 方向鍵或 A D 鍵選擇角色</p>
            <p>按 ENTER 鍵確認選擇，按 ESC 鍵返回</p>
        `;
        
        // 確認按鈕
        const confirmButton = document.createElement('button');
        confirmButton.textContent = '確認選擇';
        confirmButton.id = 'confirmCharacterButton';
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
        backButton.id = 'backFromCharacterButton';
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
            this.confirmCharacterSelection();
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
        content.appendChild(characterContainer);
        content.appendChild(instructions);
        content.appendChild(buttonContainer);
        
        characterPage.appendChild(content);
        document.body.appendChild(characterPage);
        
        // 初始化選中狀態
        this.updateCharacterSelection();
    }
    
    createCharacterOption(character, index) {
        const option = document.createElement('div');
        option.className = 'character-option';
        option.dataset.index = index;
        option.style.cssText = `
            width: 220px;
            height: 180px;
            border: 3px solid transparent;
            border-radius: 10px;
            padding: 15px;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        `;
        
        // 設定角色預覽背景
        const colors = character.colors;
        option.style.background = `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`;
        
        // 角色名稱
        const characterName = document.createElement('h3');
        characterName.textContent = character.name;
        characterName.style.cssText = `
            margin: 0 0 10px 0;
            font-size: 1.2em;
            color: white;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
        `;
        
        // 角色屬性顯示
        const statsContainer = document.createElement('div');
        statsContainer.style.cssText = `
            font-size: 0.9em;
            color: #cccccc;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
            margin-bottom: 10px;
        `;
        
        const stats = character.stats;
        statsContainer.innerHTML = `
            <div>速度: ${stats.speed}</div>
            <div>射擊: ${stats.fireRate}</div>
            <div>生命: ${stats.health}</div>
        `;
        
        // 特殊能力顯示
        const abilitiesContainer = document.createElement('div');
        abilitiesContainer.style.cssText = `
            font-size: 0.8em;
            color: #ffff00;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
        `;
        
        const abilities = character.abilities;
        const abilityTexts = [];
        if (abilities.hasSpecialShot) abilityTexts.push('特殊射擊');
        if (abilities.shieldBonus > 0) abilityTexts.push(`護盾+${abilities.shieldBonus}`);
        if (abilities.speedBonus > 0) abilityTexts.push(`速度+${abilities.speedBonus}`);
        
        abilitiesContainer.textContent = abilityTexts.length > 0 ? abilityTexts.join(', ') : '無特殊能力';
        
        // 預覽指示器
        const previewIndicator = document.createElement('div');
        previewIndicator.style.cssText = `
            position: absolute;
            bottom: 10px;
            right: 10px;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: ${colors.accent};
            box-shadow: 0 0 10px ${colors.accent};
        `;
        
        // 點擊事件
        option.addEventListener('click', () => {
            this.selectedCharacterIndex = index;
            this.updateCharacterSelection();
            this.previewCharacter(character.id);
        });
        
        option.appendChild(characterName);
        option.appendChild(statsContainer);
        option.appendChild(abilitiesContainer);
        option.appendChild(previewIndicator);
        
        return option;
    }
    
    removeCharacterSelectionHTML() {
        const characterPage = document.getElementById('characterSelectionPage');
        if (characterPage) {
            characterPage.remove();
        }
    }
    
    updateCharacterSelection() {
        const options = document.querySelectorAll('.character-option');
        options.forEach((option, index) => {
            if (index === this.selectedCharacterIndex) {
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
    
    previewCharacter(characterId) {
        // 暫時切換角色以預覽效果
        characterSystem.selectCharacter(characterId);
    }
    
    confirmCharacterSelection() {
        const selectedCharacter = this.characters[this.selectedCharacterIndex];
        if (selectedCharacter) {
            // 確認角色選擇並保存到設定
            sceneManager.setCharacter(selectedCharacter.id, true);

            
            // 返回到介紹頁面或遊戲
            this.sceneManager.switchScene('introduction');
        }
    }
    
    goBack() {
        // 恢復之前的角色
        const savedCharacterId = sceneManager.gameState.selectedCharacter;
        if (savedCharacterId) {
            characterSystem.selectCharacter(savedCharacterId);
        }
        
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
                    this.selectedCharacterIndex = Math.max(0, this.selectedCharacterIndex - 1);
                    this.updateCharacterSelection();
                    this.previewCharacter(this.characters[this.selectedCharacterIndex].id);
                    break;
                    
                case 'ArrowRight':
                case 'KeyD':
                    this.selectedCharacterIndex = Math.min(this.characters.length - 1, this.selectedCharacterIndex + 1);
                    this.updateCharacterSelection();
                    this.previewCharacter(this.characters[this.selectedCharacterIndex].id);
                    break;
                    
                case 'Enter':
                    this.confirmCharacterSelection();
                    break;
                    
                case 'Escape':
                    this.goBack();
                    break;
            }
        }
    }
}