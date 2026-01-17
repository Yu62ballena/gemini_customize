// ==UserScript==
// @name         Chat UI Fixer: Shift+Enter to Send
// @match        https://gemini.google.com/*
// @match        https://claude.ai/*
// @match        https://notebooklm.google.com/*
// @match        https://openai.com/sora/*
// @match        https://chatgpt.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    window.addEventListener('keydown', function(e) {
        // Enterキーが押された時だけ反応
        if (e.key === 'Enter') {
            
            // Shift + Enter の場合：送信ボタンを探してクリック
            if (e.shiftKey) {
                const sendButton = 
                    document.querySelector('button[aria-label*="送信"]') || 
                    document.querySelector('button[aria-label*="Send"]') ||
                    document.querySelector('button[data-testid*="send"]') ||
                    document.querySelector('button.send-button'); // 一般的なセレクタ

                if (sendButton && !sendButton.disabled) {
                    e.preventDefault();
                    sendButton.click();
                }
            } 
            // Enterのみの場合：サイト側の「Enterで送信」イベントを阻止
            else {
                // イベントの伝播を止めることで、サイト側の「送信」をキャンセルし
                // ブラウザ本来の「改行」だけを許容させます
                e.stopPropagation();
            }
        }
    }, true); // キャプチャフェーズで実行して先に捕まえる
})();
