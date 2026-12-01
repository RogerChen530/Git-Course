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

## 公開內容的安全規則

這個 repo 和網站都是公開的，任何人都看得到，包括整個 git 歷史和 GitHub Actions 的執行紀錄。

### 不能出現的內容

- 真實的 IP 位址、主機名稱、網址、埠號、帳號名稱、網域、信箱
- 任何人名
- 私鑰、憑證、密碼、token
- 個人家目錄路徑，也就是 `/home/`、`/Users/` 或 Windows 的 `C:\Users` 底下，帶有使用者名稱的路徑
- 實驗室環境的實際設定。需要時一律寫「請見實驗室內部平台上的環境說明」，範例只用規格裡的代稱

### 截圖

截圖最容易洩漏資訊，而且自動檢查讀不懂圖片的內容。放進 `src/assets/` 的點陣圖（PNG、JPG 等）和 PDF，必須先經過人工審查，並在 `src/assets/reviewed-images.txt` 登記雜湊值，否則建置會失敗。審查時確認：

- 已裁掉網址列、分頁標題、書籤列和工作列
- 畫面上沒有帳號名稱、真實姓名、repo 名稱、IP 或主機名稱。必要時改用測試帳號重新截圖，或把文字遮掉
- 圖片改過之後，雜湊值會改變，必須重新審查、重新登記

### 自動檢查

`tools/leak-check.mjs` 會用兩類規則檢查內容：

- **通用規則**：寫在程式裡，例如 IP、帶埠號的網址、電子郵件、站外網址、內部網域、ssh 指令、私鑰、家目錄路徑。規則本身不含任何實驗室資訊。
- **私有規則**：實驗室的實際名稱和位址，一行一條。**這份清單不能放進 repo**，只存在兩個地方：
  - 本機的 `~/.config/git-course/denylist.txt`
  - GitHub repo 的 **Settings → Secrets and variables → Actions** 裡，名稱為 `LEAK_DENYLIST` 的 secret

檢查會在三個時間點執行：

| 時間點 | 檢查範圍 | 作用 |
|---|---|---|
| commit 前（本機 hook） | 目前的檔案 | **主要防線。** 內容一旦 push 到公開的 repo，就已經公開了 |
| push 前（本機 hook） | 整個 git 歷史 | 攔下用 `--no-verify` 略過 commit 檢查的內容 |
| GitHub Actions 發布前 | 目前的檔案和整個 git 歷史 | 最後一道防線：沒通過就不更新網站。CI 紀錄只會顯示檔案、行號和規則名稱，不會顯示符合的文字 |

每次 clone 這個 repo 之後，都要先啟用本機的 hook：

```text
git config core.hooksPath tools/hooks
```

手動檢查：

```text
node tools/leak-check.mjs
node tools/leak-check.mjs --history
```

### 萬一洩漏了

1. 把內容視為已經公開。如果洩漏的是密碼或 token，立刻更換。
2. 通知講師和實驗室負責人。
3. 從最新版本移除，並和講師討論是否需要改寫歷史。改寫歷史需要強制 push，只能由講師決定和執行。

## 部署到 GitHub Pages

1. 把本教材的檔案上傳到獨立的 GitHub repo。包含根目錄的 `.github/` 資料夾。
2. 到該 repo 的 **Settings → Pages**，將 **Source** 選為 **GitHub Actions**。
3. 從 **Actions** 執行「發布 Git 教學網站」，或推送到 repo 的預設分支。流程會建置、檢查並發布 `dist/`。
4. 工作流程完成後，從 **Settings → Pages** 開啟 GitHub 提供的網站連結。

網站的內部連結都使用相對路徑。repo 改名或轉移時，通常不必修改教材內的連結。

## 審稿待確認

- 協作頁預留了合併請求的截圖位置。確認畫面可公開後，把截圖放進 `src/assets/`，再更新 `lessons/collaboration.md` 的相對圖片連結。
