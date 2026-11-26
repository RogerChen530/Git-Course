# 實驗室 Git 教學

這套靜態教材帶學員從 Windows 的 PowerShell 出發，把程式碼送到遠端，再到 Linux 主機拉下來執行。

## 檔案結構

```text
lessons/                    每一頁的 Markdown 內容
pages.json                 頁面標題、章節分組和閱讀順序
src/layout.html            共用的版面
src/assets/                樣式、瀏覽器互動與流程圖
src/icons.mjs              版面圖示
tools/build.mjs            從 Markdown 產生靜態網站
tools/check.mjs            檢查輸出、站內連結與程式碼區塊
tools/vendor/              隨 repo 提供的 Markdown 解析工具與授權
.github/workflows/pages.yml GitHub Pages 發布流程
```

## 修改內容

1. 找到 `lessons/` 下對應的 Markdown 檔。保留第一行的 `#` 標題。
2. 一般教材可寫 Markdown 標題、清單、表格與連結。圖片放在 `src/assets/`，連結用 `assets/檔名`。
3. 連到其他教材時，使用輸出頁面的相對連結，例如 `basics.html` 或 `collaboration.html#衝突`。章節連結以標題轉成小寫，符號和空格合併為連字號。
4. 需要提醒時可用 Markdown 的 `> [!IMPORTANT]` 或 `> [!WARNING]`，下一行用 `>` 寫內容。指令區塊標記為 `git` 會顯示「PowerShell 和 bash 相同」。專用指令分別用 `powershell` 或 `bash`。輸出用 `output`。
5. 確保任何可能停下來要求輸入的指令各有自己的程式碼區塊。實驗室環境資訊使用規格的代稱。實際資訊請見實驗室內部平台上的環境說明。

首頁有專用版面。修改 `index.md` 時，保留第一區的流程圖、第二區的三個使用情境，以及最後的實驗室環境說明。

## 新增一頁

1. 在 `lessons/` 新增 Markdown，例如 `practice.md`，並以一個 `#` 標題開頭。
2. 在 `pages.json` 插入對應項目。把 `id` 填成檔名去掉 `.md`，另填 `title`、`group`、`description` 與 `keywords`。可用 `parent` 將它放進母頁的子目錄。
3. `pages.json` 的陣列順序同時決定側邊導覽和上一頁、下一頁。要新增可列印的速查表，可加上 `"kind": "print"`。
4. 重新建置，檢查新頁面和相鄰頁的導覽。

## 本機建置與檢查

使用 Node.js 20 或更新版本。在 repo 資料夾執行下列指令。Markdown 解析工具已包含在 repo 裡。

```text
node tools/build.mjs
node tools/check.mjs
```

瀏覽器開啟 `dist/index.html` 就能預覽。兩篇速查表可用「列印 A4」檢查列印版面。請選擇 A4 直向。

## 部署到 GitHub Pages

1. 把本教材的檔案上傳到獨立的 GitHub repo。包含根目錄的 `.github/` 資料夾。
2. 到該 repo 的 **Settings → Pages**，將 **Source** 選為 **GitHub Actions**。
3. 從 **Actions** 執行「發布 Git 教學網站」，或推送到 repo 的預設分支。流程會建置、檢查並發布 `dist/`。
4. 工作流程完成後，從 **Settings → Pages** 開啟 GitHub 提供的網站連結。

網站的內部連結都使用相對路徑。repo 改名或轉移時，通常不必修改教材內的連結。

## 審稿待確認

- `TODO(確認)` 規格列出三個拓展平台分級。第四級的名稱與內容待確認。
- 協作頁預留了合併請求的截圖位置。確認畫面可公開後，把截圖放進 `src/assets/`，再更新 `lessons/collaboration.md` 的相對圖片連結。
