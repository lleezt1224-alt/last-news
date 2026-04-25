// ========================
// 交互效果與動畫
// ========================

// 觀察元素進入視圖時的動畫
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 對文章區段應用觀察
document.querySelectorAll('.article-section').forEach(function(section) {
    section.style.opacity = '0';
    observer.observe(section);
});

// ========================
// 圖表佔位符的交互效果
// ========================
const chartPlaceholders = document.querySelectorAll('.chart-placeholder');

chartPlaceholders.forEach(function(placeholder, index) {
    // 添加點擊事件
    placeholder.addEventListener('click', function() {
        console.log('圖表 ' + (index + 1) + ' 被點擊，準備嵌入');
        // 這裡可以添加模式視窗或其他交互
    });

    // 添加滑鼠進入效果
    placeholder.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
    });

    // 添加滑鼠離開效果
    placeholder.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// ========================
// 平滑捲動改進
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================
// 頁面捲動時的浮動背景視差效果
// ========================
const floatOrbs = document.querySelectorAll('.float-orb');

window.addEventListener('scroll', function() {
    const scrollPosition = window.pageYOffset;
    
    floatOrbs.forEach(function(orb, index) {
        const speed = 0.5 + (index * 0.1);
        orb.style.transform = `translateY(${scrollPosition * speed}px)`;
    });
});

// ========================
// 動態背景顏色效果（根據光標位置）
// ========================
const backgroundAnimation = document.querySelector('.background-animation');

document.addEventListener('mousemove', function(e) {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    backgroundAnimation.style.setProperty('--mouse-x', x);
    backgroundAnimation.style.setProperty('--mouse-y', y);
});

// ========================
// 頁面載入完成後的初始化
// ========================
document.addEventListener('DOMContentLoaded', function() {
    // 頁面全部加載完成後，如果需要可以在此添加其他初始化
    console.log('香港零售市場數據新聞網頁已加載完成');
});

// ========================
// 曝光埋點函數（用於分析）
// ========================
function trackChartInsertion(chartNumber, fileName) {
    console.log(`已插入圖表 ${chartNumber}：${fileName}`);
    // 這裡可以連接到您的分析服務
    // 例如：ga('send', 'event', 'charts', 'inserted', fileName);
}

// 導出函數供外部使用
window.chartAPI = {
    insertChart: function(chartNumber, containerId, config) {
        const container = document.querySelector(containerId);
        if (container && container.classList.contains('chart-placeholder')) {
            container.innerHTML = ''; // 清空佔位符容容
            // 在此插入您的圖表代碼
            trackChartInsertion(chartNumber, config.title);
            return true;
        }
        return false;
    },
    updatePlaceholder: function(chartNumber, htmlContent) {
        const placeholders = document.querySelectorAll('.chart-placeholder');
        if (chartNumber > 0 && chartNumber <= placeholders.length) {
            placeholders[chartNumber - 1].innerHTML = htmlContent;
        }
    }
};
