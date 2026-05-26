/**
 * WebP 批量轉換 · Batch WebP Converter
 * Google Apps Script 入口檔案 · Google Apps Script entry point
 *
 * 部署方式 (Deploy):
 *   1. 在 Google Apps Script 編輯器中新增專案
 *   2. 將本檔案內容貼到 Code.gs
 *   3. 新增一個 HTML 檔案命名為 "index"，並貼上 index.html 的內容
 *   4. 點選「部署 → 新增部署作業」→ 類型選「網頁應用程式」
 *   5. 執行身分: 我自己；存取權限: 任何人 (或依需求選擇)
 *   6. 部署後取得網址即可使用
 */

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('WebP 批量轉換 · Batch WebP Converter')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
