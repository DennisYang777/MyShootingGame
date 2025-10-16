#!/usr/bin/env python3
"""
簡單的 HTTP 伺服器來運行射擊遊戲
"""

import http.server
import socketserver
import webbrowser
import os
from pathlib import Path

PORT = 8000

class GameHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # 添加 CORS 標頭以避免跨域問題
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

def start_server():
    # 確保在正確的目錄中
    os.chdir(Path(__file__).parent)
    
    with socketserver.TCPServer(("", PORT), GameHTTPRequestHandler) as httpd:
        print(f"🚀 射擊遊戲伺服器啟動!")
        print(f"📍 本地地址: http://localhost:{PORT}")
        print(f"🎮 在瀏覽器中打開遊戲...")
        print(f"⏹️  按 Ctrl+C 停止伺服器")
        
        # 自動打開瀏覽器
        webbrowser.open(f'http://localhost:{PORT}')
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 伺服器已停止")

if __name__ == "__main__":
    start_server()