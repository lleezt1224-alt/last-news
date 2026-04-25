# 香港零售市場數據新聞網頁

## 📋 項目概述

這是一個專業的響應式數據新聞網頁框架，專為互動性強的新聞報導設計。具有浮動動畫、平滑捲動效果和現代的配色方案。

## 🎨 設計特點

### 顏色主題
- **#272932** - 深灰/深藍（主要文字顏色）
- **#4D7EA8** - 中藍（主要品牌色）
- **#828489** - 灰色（輔助文字）
- **#9E90A2** - 紫灰色（強調色）
- **#B6C2D9** - 淺藍灰（淺色元素）

### 動畫效果
✨ **浮動背景球體** - 3個浮動的半透明球體漂浮在背景中
🔄 **視差效果** - 捲動時背景會產生視差效果
💫 **進入動畫** - 元素進入視圖時會自動觸發淡入向上動畫
🎯 **hover 效果** - 卡片和圖表佔位符有互動反饋

## 📁 文件結構

```
/
├── index.html          # 主要HTML文件
├── styles.css          # 完整的样式表（含所有動畫）
├── script.js           # 交互功能和動畫控制
└── README.md           # 本文件
```

## 🚀 快速開始

### 1. 打開網頁
直接在瀏覽器中打開 `index.html` 文件，或使用本地服務器：

```bash
# 使用 Python 3
python -m http.server 8000

# 使用 Python 2
python -m SimpleHTTPServer 8000

# 使用 Node.js (http-server)
npx http-server
```

然後訪問 `http://localhost:8000`

### 2. 嵌入圖表

網頁中有 5 個圖表佔位符，您可以通過以下方式嵌入圖表：

#### 方式 A：使用 JavaScript API（推薦）

```javascript
// 在 script.js 加載後，使用以下代碼
window.chartAPI.updatePlaceholder(1, `
    <div id="chart-1" style="width:100%; height:500px;"></div>
    <script src="https://cdn.plot.ly/plotly-latest.min.js"><\/script>
    <script>
        // 您的 Plotly 或其他圖表庫代碼
    <\/script>
`);
```

#### 方式 B：直接編輯 HTML

在 `index.html` 中找到相應的圖表佔位符並替換：

```html
<!-- 原始佔位符 -->
<div class="chart-placeholder">
    <div class="placeholder-icon">📊</div>
    <p class="placeholder-text">圖表1：零售銷售額與訪港旅客人數趨勢對比折線圖</p>
</div>

<!-- 替換為您的圖表 -->
<div class="chart-container">
    <div id="chart-1"></div>
</div>
```

#### 方式 C：使用流行的圖表庫

**Plotly.js 示例：**
```html
<div class="chart-placeholder" id="chart-1"></div>

<script src="https://cdn.plot.ly/plotly-latest.min.js"></script>
<script>
    var data = [{
        x: ['2024-01', '2024-02', '2024-03'],
        y: [100, 120, 110],
        type: 'scatter',
        mode: 'lines+markers'
    }];
    
    var layout = {
        title: '零售銷售額趨勢',
        xaxis: { title: '時間' },
        yaxis: { title: '銷售額（億港元）' }
    };
    
    Plotly.newPlot('chart-1', data, layout);
</script>
```

**ECharts 示例：**
```html
<div class="chart-placeholder" style="width: 100%; height: 400px;" id="chart-1"></div>

<script src="https://echarts.apache.org/dist/echarts.min.js"></script>
<script>
    var myChart = echarts.init(document.getElementById('chart-1'));
    var option = {
        title: { text: '零售銷售額與訪港旅客人數' },
        xAxis: { type: 'category', data: ['1月', '2月', '3月'] },
        yAxis: { type: 'value' },
        series: [
            { data: [120, 200, 150], type: 'line', name: '銷售額' },
            { data: [90, 180, 130], type: 'line', name: '旅客人數' }
        ]
    };
    myChart.setOption(option);
</script>
```

## 📊 圖表佔位符列表

| 圖表 | 建議位置 | 建議類型 |
|------|--------|--------|
| 圖表1 | 第一段後 | 雙軸折線圖 |
| 圖表2 | 第二段後 | 地圖/熱力圖 |
| 圖表3 | 第三段第一部分 | 折線圖或柱狀圖 |
| 圖表4 | 第三段第二部分 | 折線圖 |
| 圖表5 | 第四段後 | 柱狀對比圖 |

## 🔧 自定義選項

### 修改顏色主題

在 `styles.css` 中修改 `:root` 下的 CSS 變數：

```css
:root {
    --color-dark: #272932;      /* 修改深色 */
    --color-primary: #4D7EA8;   /* 修改主色 */
    --color-secondary: #828489; /* 修改輔助色 */
    /* ... 其他顏色 ... */
}
```

### 調整動畫速度

在 `styles.css` 中修改動畫時間：

```css
.float-orb {
    animation-duration: 20s;  /* 改成其他秒數 */
}

@keyframes float1 {
    /* 修改關鍵幀參數 */
}
```

### 改變佈局寬度

```css
.container {
    max-width: 900px;  /* 改為您想要的寬度 */
}
```

## 💡 使用建議

1. **圖表選擇** - 使用與報導主題相關的互動式圖表（Plotly、ECharts、D3.js）
2. **數據資源** - 確保使用可信的數據來源並清楚標註
3. **性能優化** - 大型圖表應在單獨的 JavaScript 文件中加載，降低首頁加載時間
4. **測試** - 在多種設備（手機、平板、桌面）上測試
5. **無障礙性** - 為圖表添加替代文本和鍵盤導航

## 📱 響應式設計

網頁已針對以下設備優化：
- 📌 桌面設備（1200px+）
- 🖥️ 平板設備（768px - 1199px）
- 📱 手機設備（< 768px）

## 🎯 互動功能

- ✅ 平滑捲動到錨點
- ✅ 圖表佔位符 hover 效果
- ✅ 元素進入時的動畫
- ✅ 背景視差效果
- ✅ 光標跟蹤效果

## 🔗 推薦的圖表庫

- **Plotly.js** - 互動式圖表庫
- **ECharts** - 強大的數據視覺化
- **D3.js** - 完全自定義
- **Chart.js** - 簡單輕便
- **Tableau Public** - 商業級別

## 📝 許可證

本項目為數據新聞框架，可自由修改和使用。

## 📞 技術支持

遇到問題？檢查以下內容：
- 確保所有文件都在同一個目錄中
- 檢查瀏覽器控制台是否有錯誤信息
- 確保圖表庫 CDN 可以正常訪問
- 清除瀏覽器快取並重新加載

---

**祝您的數據新聞項目順利！** 🚀
