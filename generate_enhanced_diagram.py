#!/usr/bin/env python3
"""
生成增強版太空射擊遊戲架構圖 - 反映最新的完整系統架構
包含場景管理、主題系統、角色系統、強化道具系統、效能監控等
"""

try:
    from diagrams import Diagram, Cluster, Edge
    from diagrams.generic.blank import Blank
    from diagrams.generic.compute import Rack
    from diagrams.generic.database import SQL
    from diagrams.generic.network import Switch
    from diagrams.generic.storage import Storage
    from diagrams.onprem.monitoring import Grafana
    from diagrams.onprem.client import Users
    print("✅ 成功導入 diagrams 套件")
except ImportError as e:
    print(f"❌ 導入錯誤: {e}")
    print("請安裝 diagrams 套件: pip install diagrams")
    exit(1)

def generate_enhanced_game_architecture():
    """生成完整的遊戲架構圖，反映最新的模組化結構"""
    
    with Diagram(
        "Enhanced Space Shooter - Modular Architecture (2024)", 
        show=False, 
        direction="TB",
        filename="generated-diagrams/enhanced-space-shooter-complete",
        outformat="png"
    ):
        
        # 使用者層
        users = Users("遊戲玩家")
        
        # 主初始化層
        with Cluster("Main Initialization Layer"):
            main_js = Rack("main.js\n主初始化檔案")
            html_loader = Switch("index.html\n模組載入器")
        
        # 場景管理層 (js/scenes/)
        with Cluster("Scene Management Layer (js/scenes/)"):
            scene_manager = Rack("SceneManager\n場景管理器")
            base_scene = Blank("BaseScene\n基礎場景類別")
            
            with Cluster("Scene Implementations"):
                intro_scene = Blank("IntroductionScene\n遊戲介紹場景")
                theme_scene = Blank("ThemeSelectionScene\n主題選擇場景")
                char_scene = Blank("CharacterSelectionScene\n角色選擇場景") 
                game_scene = Blank("GameScene\n主遊戲場景")
        
        # 核心系統層 (js/core/)
        with Cluster("Core Systems Layer (js/core/)"):
            theme_system = Rack("ThemeSystem\n主題系統")
            character_system = Rack("CharacterSystem\n角色系統")
        
        # 管理器層 (js/managers/)
        with Cluster("Managers Layer (js/managers/)"):
            settings_manager = SQL("SettingsManager\n設定管理器")
            performance_monitor = Grafana("PerformanceMonitor\n效能監控")
        
        # 系統層 (js/systems/)
        with Cluster("Systems Layer (js/systems/)"):
            powerup_system = Rack("PowerUpSystem\n強化道具系統")
            powerup_ui = Blank("PowerUpUIManager\nUI管理器")
            
            with Cluster("PowerUps (js/systems/powerups/)"):
                powerup_class = Storage("PowerUp\n道具類別")
        
        # 實體層 (js/entities/)
        with Cluster("Entities Layer (js/entities/)"):
            bullet_entity = Blank("Bullet\n子彈實體")
            enemy_entity = Blank("Enemy\n敵人實體")
            health_bar = Blank("HealthBar\n血量條")
            collision_utils = Blank("CollisionUtils\n碰撞工具")
        
        # 效果層 (js/effects/)
        with Cluster("Effects Layer (js/effects/)"):
            visual_effects = Blank("ThemeVisualEffects\n視覺效果系統")
            particle_base = Blank("Particle\n基礎粒子")
            themed_particle = Blank("ThemedParticle\n主題粒子")
        
        # 連接關係 - 初始化流程
        users >> Edge(label="載入遊戲", color="blue") >> html_loader
        html_loader >> Edge(label="模組載入", color="green") >> main_js
        main_js >> Edge(label="系統初始化", color="orange") >> scene_manager
        
        # 場景繼承關係
        base_scene >> Edge(label="繼承", style="dashed", color="gray") >> intro_scene
        base_scene >> Edge(label="繼承", style="dashed", color="gray") >> theme_scene
        base_scene >> Edge(label="繼承", style="dashed", color="gray") >> char_scene
        base_scene >> Edge(label="繼承", style="dashed", color="gray") >> game_scene
        
        # 場景管理連接
        scene_manager >> intro_scene
        scene_manager >> theme_scene  
        scene_manager >> char_scene
        scene_manager >> game_scene
        
        # 核心系統連接
        theme_scene >> Edge(label="主題選擇", color="purple") >> theme_system
        char_scene >> Edge(label="角色選擇", color="green") >> character_system
        theme_system >> character_system
        theme_system >> visual_effects
        
        # 管理器連接
        settings_manager >> theme_system
        settings_manager >> character_system
        performance_monitor >> visual_effects
        performance_monitor >> powerup_system
        
        # 遊戲邏輯連接
        game_scene >> bullet_entity
        game_scene >> enemy_entity
        game_scene >> powerup_system
        
        # 系統間連接
        powerup_system >> powerup_class
        powerup_system >> powerup_ui
        enemy_entity >> health_bar
        
        # 效果系統連接
        visual_effects >> particle_base
        visual_effects >> themed_particle
        game_scene >> visual_effects
        
        # 工具連接
        game_scene >> collision_utils

def generate_modular_file_structure_diagram():
    """生成模組化檔案結構圖，展示新的檔案組織"""
    
    with Diagram(
        "Space Shooter - Modular File Structure", 
        show=False, 
        direction="TB",
        filename="generated-diagrams/space-shooter-file-structure",
        outformat="png"
    ):
        
        # HTML 載入器
        with Cluster("HTML Entry Point"):
            html_entry = Switch("index.html\n模組載入順序")
        
        # 基礎層
        with Cluster("Base Layer"):
            base_scene = Blank("js/scenes/base/\nBaseScene.js")
        
        # 核心系統層
        with Cluster("Core Systems (js/core/)"):
            theme_core = Rack("ThemeSystem.js")
            char_core = Rack("CharacterSystem.js") 
            scene_core = Rack("SceneManager.js")
        
        # 管理器層
        with Cluster("Managers (js/managers/)"):
            settings_mgr = SQL("SettingsManager.js")
            perf_mgr = Grafana("PerformanceMonitor.js")
        
        # 效果系統層
        with Cluster("Effects (js/effects/)"):
            particle_fx = Blank("Particle.js")
            themed_fx = Blank("ThemedParticle.js")
            visual_fx = Blank("ThemeVisualEffects.js")
        
        # 實體層
        with Cluster("Entities (js/entities/)"):
            collision_entity = Blank("CollisionUtils.js")
            bullet_entity = Blank("Bullet.js")
            health_entity = Blank("HealthBar.js")
            enemy_entity = Blank("Enemy.js")
        
        # 系統層
        with Cluster("Systems (js/systems/)"):
            powerup_class = Storage("powerups/PowerUp.js")
            powerup_sys = Rack("PowerUpSystem.js")
            powerup_ui = Blank("PowerUpUIManager.js")
        
        # 場景層
        with Cluster("Scenes (js/scenes/)"):
            game_scene = Blank("GameScene.js")
            intro_scene = Blank("IntroductionScene.js")
            theme_scene = Blank("ThemeSelectionScene.js")
            char_scene = Blank("CharacterSelectionScene.js")
            scene_index = Switch("index.js")
        
        # 主初始化
        with Cluster("Main Entry"):
            main_init = Rack("js/main.js\n系統整合與初始化")
        
        # 載入順序連接
        html_entry >> Edge(label="1. 基礎", color="blue") >> base_scene
        html_entry >> Edge(label="2. 核心", color="green") >> theme_core
        html_entry >> Edge(label="3. 管理", color="orange") >> settings_mgr
        html_entry >> Edge(label="4. 效果", color="purple") >> particle_fx
        html_entry >> Edge(label="5. 實體", color="red") >> collision_entity
        html_entry >> Edge(label="6. 系統", color="yellow") >> powerup_class
        html_entry >> Edge(label="7. 場景", color="cyan") >> game_scene
        html_entry >> Edge(label="8. 初始化", color="gray") >> main_init

def generate_system_interaction_diagram():
    """生成系統互動圖，展示模組化後的資料流"""
    
    with Diagram(
        "Space Shooter - Modular System Interactions", 
        show=False, 
        direction="LR",
        filename="generated-diagrams/space-shooter-interactions",
        outformat="png"
    ):
        
        # 輸入層
        with Cluster("Input Layer"):
            user_input = Users("使用者輸入")
            dom_events = Switch("DOM 事件")
        
        # 初始化層
        with Cluster("Initialization Layer"):
            main_init = Rack("main.js\n系統初始化")
            validation = Blank("系統整合驗證")
        
        # 管理層
        with Cluster("Management Layer"):
            scene_mgr = Rack("SceneManager")
            settings_mgr = SQL("SettingsManager")
            perf_monitor = Grafana("PerformanceMonitor")
        
        # 核心系統層
        with Cluster("Core Systems Layer"):
            theme_sys = Rack("ThemeSystem")
            char_sys = Rack("CharacterSystem")
        
        # 遊戲系統層
        with Cluster("Game Systems Layer"):
            powerup_sys = Rack("PowerUpSystem")
            visual_fx = Blank("ThemeVisualEffects")
        
        # 場景層
        with Cluster("Scene Layer"):
            active_scene = Blank("當前場景")
            game_objects = Blank("遊戲物件")
        
        # 輸出層
        with Cluster("Output Layer"):
            canvas_render = Switch("Canvas 渲染")
            ui_updates = Blank("UI 更新")
        
        # 資料流連接
        user_input >> dom_events >> scene_mgr
        main_init >> validation >> scene_mgr
        
        scene_mgr >> Edge(label="場景切換", color="green") >> active_scene
        scene_mgr >> Edge(label="主題管理", color="purple") >> theme_sys
        scene_mgr >> Edge(label="角色管理", color="cyan") >> char_sys
        
        settings_mgr >> Edge(label="配置同步", color="orange") >> theme_sys
        settings_mgr >> Edge(label="配置同步", color="orange") >> char_sys
        settings_mgr >> Edge(label="效能設定", color="red") >> perf_monitor
        
        theme_sys >> Edge(label="視覺主題", color="purple") >> visual_fx
        char_sys >> Edge(label="角色屬性", color="cyan") >> game_objects
        powerup_sys >> Edge(label="道具效果", color="yellow") >> game_objects
        
        active_scene >> game_objects
        game_objects >> canvas_render
        visual_fx >> canvas_render
        powerup_sys >> ui_updates
        
        perf_monitor >> Edge(label="自動優化", color="red", style="dashed") >> visual_fx
        perf_monitor >> Edge(label="自動優化", color="red", style="dashed") >> powerup_sys

if __name__ == "__main__":
    print("🎮 生成最新模組化太空射擊遊戲架構圖...")
    
    try:
        print("📊 生成模組化遊戲架構圖...")
        generate_enhanced_game_architecture()
        print("✅ 模組化架構圖已生成: generated-diagrams/enhanced-space-shooter-complete.png")
        
        print("📊 生成檔案結構圖...")
        generate_modular_file_structure_diagram()
        print("✅ 檔案結構圖已生成: generated-diagrams/space-shooter-file-structure.png")
        
        print("📊 生成系統互動圖...")
        generate_system_interaction_diagram()
        print("✅ 系統互動圖已生成: generated-diagrams/space-shooter-interactions.png")
        
        print("🎉 所有架構圖生成完成！")
        
        print("\n🔧 2024年模組化架構特色:")
        print("• 完全模組化的檔案結構")
        print("• 清晰的依賴關係管理")
        print("• 分層架構設計 (8個主要層級)")
        print("• 系統整合驗證機制")
        print("• 自動化效能監控與優化")
        print("• 完整的場景管理系統")
        print("• 主題與角色系統整合")
        print("• 強化道具系統 (6種道具)")
        
        print("\n📁 檔案組織結構:")
        print("• js/core/ - 核心系統服務")
        print("• js/managers/ - 管理器類別")
        print("• js/systems/ - 遊戲系統")
        print("• js/entities/ - 遊戲實體")
        print("• js/effects/ - 視覺效果")
        print("• js/scenes/ - 場景管理")
        print("• js/main.js - 主初始化")
        
        print("\n📈 技術改進:")
        print("• 模組化載入順序")
        print("• 系統間解耦")
        print("• 錯誤處理與恢復")
        print("• 效能自動優化")
        print("• 設定持久化")
        
    except Exception as e:
        print(f"❌ 生成架構圖時發生錯誤: {e}")
        print("請確保已安裝 diagrams 套件: pip install diagrams")