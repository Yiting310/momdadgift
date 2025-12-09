// --- 1. 卡片內容資料庫 (請在這裡修改你的文字) ---
const messages = {
    dad: {
        title: "To 親愛的老爸 🎅",
        body: `
            <p>Merry Christmas！</p>
            <p>這一年辛苦你了。你總是像那棵最堅固的聖誕樹(哈哈這樣形容對嗎)，幫我們家擋風遮雨。</p>
            <p>記得要照顧好身體，雖然可能要繼續辛苦你🥲愛你🫶 希望這個節日你能好好放鬆，聽聽你喜歡的歌。</p>
            <p style="text-align:right;">愛你的女兒 上</p>
        `,
        bgColor: "#145A32", // 爸爸背景色 (深綠)
        titleColor: "#145A32"
    },
    mom: {
        title: "To 親愛的老媽 🤶",
        body: `
            <p>Merry Christmas！</p>
            <p>謝謝妳總是把家裡打理得這麼溫暖，還有煮那些好吃的(創意)料理（又想回家吃飯了!）。</p>
            <p>辛苦你都兩邊跑來跑去，記得不要太常吃隔夜菜!身體請顧好~~~愛妳喔!💖</p>
            <p style="text-align:right;">愛你的女兒 上</p>
        `,
        bgColor: "#922b21", // 媽媽背景色 (深紅)
        titleColor: "#922b21"
    }
};

// --- 2. 音樂控制功能 ---
function toggleMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-btn');

    // 如果目前暫停中 -> 播放
    if (audio.paused) {
        audio.volume = 0.5; // 設定音量
        audio.play();
        btn.innerHTML = "🎵 音樂播放中..."; 
        btn.classList.add('playing');
    } 
    // 如果播放中 -> 暫停
    else {
        audio.pause();
        btn.innerHTML = "🎵 點我開啟聖誕音樂";
        btn.classList.remove('playing');
    }
}

// --- 3. 打開信件功能 ---
function openLetter(person) {
    const screen = document.getElementById('selection-screen');
    const letterCard = document.getElementById('letter-card');
    const title = document.getElementById('letter-title');
    const body = document.getElementById('letter-body');

    // ★ 音樂保險機制 ★
    // 如果他們忘記按音樂鈕，直接點信封，系統自動幫忙播放
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-btn');
    if (audio.paused) {
        audio.volume = 0.5;
        audio.play();
        // 順便更新按鈕狀態，雖然這時候已經看不到按鈕了 XD
        btn.innerHTML = "🎵 音樂播放中...";
        btn.classList.add('playing');
    }

    // 淡出入口畫面
    screen.classList.add('fade-out');

    // 改變背景顏色
    document.body.style.backgroundColor = messages[person].bgColor;

    // 寫入文字
    title.innerText = messages[person].title;
    body.innerHTML = messages[person].body;
    title.style.color = messages[person].titleColor;

    // 顯示信紙
    setTimeout(() => {
        letterCard.classList.add('active');
    }, 300);
}

// --- 4. 關閉信件功能 ---
function closeLetter() {
    const screen = document.getElementById('selection-screen');
    const letterCard = document.getElementById('letter-card');

    letterCard.classList.remove('active');
    
    // 恢復原始背景
    document.body.style.backgroundColor = "#0f3d3e";

    // 顯示入口
    setTimeout(() => {
        screen.classList.remove('fade-out');
    }, 500);
}