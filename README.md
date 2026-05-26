# WebP 批量轉換 · Batch WebP Converter

一個部署在 Google Apps Script 上的靜態網頁，可在瀏覽器中將圖片批量轉成 WebP 格式。所有轉換在使用者本地完成，圖片不會上傳到伺服器。

## 檔案 Files

- `Code.gs` — Google Apps Script 入口（提供 `doGet`）
- `index.html` — 前端網頁（拖放、轉換、下載全部寫在這個檔案中）

## 部署步驟 Deployment

1. 前往 [https://script.google.com](https://script.google.com) 新增專案。
2. 將 `Code.gs` 的內容貼到預設的 `Code.gs` 檔案中。
3. 點選 **檔案 → 新增 → HTML 檔案**，命名為 `index`（不要加 `.html`），然後將 `index.html` 的內容整段貼進去。
4. 點選右上 **部署 → 新增部署作業**。
   - 類型選擇 **網頁應用程式 (Web app)**
   - 執行身分：**我自己**
   - 存取權限：依需求選擇（**只有自己** 或 **任何人**）
5. 部署完成後會得到一個 `https://script.google.com/macros/s/.../exec` 網址，直接開啟即可使用。

## 功能 Features

- 支援多張圖片同時加入（點選或拖曳）
- 自動轉成 WebP（品質 0.9）
- 顯示原始大小、轉換後大小與節省百分比
- 可單張下載或一次下載全部
- 中英雙語介面、簡約現代風格

## 備註 Notes

- WebP 轉換使用瀏覽器原生 Canvas API (`canvas.toBlob('image/webp')`)，Chrome / Edge / Firefox / Safari 14+ 均支援。
- 若日後想增加品質滑桿、尺寸調整或 ZIP 打包下載，只需修改 `index.html` 即可，無需更動 `Code.gs`。
