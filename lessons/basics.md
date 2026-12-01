# 基本操作

在 Windows 用 PowerShell。在 Linux 用 bash。實際的網址、憑證安裝和可用主機，請見實驗室內部平台上的環境說明。

repo（repository）是存放程式碼和版本紀錄的地方。先把遠端的練習 repo 複製到 Windows。

## Windows｜取得 repo

### git clone

**用途** 從遠端複製一份 repo 到目前所在的資料夾。

```git
git clone "<平台網址>/<你的帳號>/<repo 名稱>.git"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `clone` | 子命令 | 把遠端 repo 複製到本機。 |
| `" "` | 字串邊界 | 把整段網址交給 Git。 |
| `<平台網址>/<你的帳號>/<repo 名稱>.git` | 引數 | 要複製的遠端網址。 |

**網址結構**

網址的寫法是 `<平台網址>/<你的帳號>/<repo 名稱>.git`。先在練習 repo 的網頁上複製實際網址，再替換引號內整段代稱。

| 網址部分 | 在哪裡 |
| --- | --- |
| 協定 | 在 `<平台網址>` 開頭，決定如何連到平台。 |
| 主機 | 在 `<平台網址>` 內，指出要連到哪一台主機。 |
| 埠號 | 在 `<平台網址>` 內。有明列時會跟在主機名稱後。 |
| 擁有者 | `<你的帳號>`，是範例 repo 的擁有者。 |
| repo 名稱 | `<repo 名稱>`，是要複製的 repo。 |
| `.git` | 網址最後的字樣。請使用平台提供的 clone 網址。 |

**執行後會看到什麼**

```output
Cloning into '<repo 名稱>'...
```

**常見錯誤** `repository not found`。先確認 clone 網址和你對 repo 的存取權。若有憑證錯誤，請見實驗室內部平台上的環境說明。

### cd

**用途** 切換到剛剛 clone 下來的 repo 資料夾。

```git
cd "<repo 名稱>"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `cd` | 程式 | 在 shell 切換目前所在的資料夾。 |
| `" "` | 字串邊界 | 讓名稱裡的空格不被切開。 |
| `<repo 名稱>` | 引數 | 資料夾的路徑。請替換成剛出現的資料夾名稱。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。提示字元會依 shell 設定顯示目前位置。）
```

**常見錯誤** `Cannot find path` 或 `No such file or directory`。確認目前位於 clone 時的資料夾，並檢查名稱。

## Windows｜設定這個 repo

前兩個設定會寫進 commit 的作者資訊。請把引號內的 `...` 換成自己的資料。登入 Git 平台時用的認證資訊另行處理。第三個設定決定 `git pull` 怎麼整合更新。

> [!IMPORTANT]
> 設定時省略 `--global`。加上它會影響這台電腦上同一帳號的所有 repo。多人共用同一個系統帳號時，這兩項全域設定可能會被彼此覆蓋。

### git config user.name

**用途** 設定這個 repo 在 commit 中顯示的作者名稱。

```git
git config user.name "..."
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `config` | 子命令 | 設定 Git 的行為或資訊。 |
| `user.name` | 設定名稱 | 設定 commit 的作者名稱。 |
| `" "` | 字串邊界 | 讓名稱裡的空格不被切開。 |
| `...` | 設定值 | 請換成自己的作者名稱。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。）
```

**常見錯誤** `not in a git directory`。先切換到剛 clone 的 repo 資料夾。

### git config user.email

**用途** 設定這個 repo 在 commit 中顯示的作者電子郵件。

```git
git config user.email "..."
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `config` | 子命令 | 設定 Git 的行為或資訊。 |
| `user.email` | 設定名稱 | 設定 commit 的作者電子郵件。 |
| `" "` | 字串邊界 | 把電子郵件保留為一個片段。 |
| `...` | 設定值 | 請換成自己的電子郵件。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。）
```

**常見錯誤** `not in a git directory`。先切換到剛 clone 的 repo 資料夾。

### git config pull.rebase

本機和遠端都有新 commit 時，沒有這項設定的 Git 可能會停下來，要你先選擇整合方式。設定後，`git pull` 一律用合併整合，衝突標記的方向也和[衝突](collaboration.html#衝突)的說明一致。

**用途** 設定這個 repo 用合併的方式整合 `git pull` 取回的更新。

```git
git config pull.rebase false
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `config` | 子命令 | 設定 Git 的行為或資訊。 |
| `pull.rebase` | 設定名稱 | 決定 `git pull` 遇到兩邊都有新 commit 時，用哪種方式整合。 |
| `false` | 設定值 | 不用 rebase，改用合併。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。）
```

**常見錯誤** `not in a git directory`。先切換到剛 clone 的 repo 資料夾。

這三個設定只寫進目前這個 repo。Windows 和 Linux 上的 clone 是兩個獨立的 repo，兩邊都要各設定一次。

## Windows｜寫程式並存成版本

如果這個 repo 已經在電腦上，每次開工先做 [git pull](#git-pull)。第一次練習時，在 repo 資料夾新增 `analyze.py`，寫入下面一行。

```python
print("Hello Git")
```

### git status

**用途** 查看工作區和暫存區有哪些改動。

```git
git status
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `status` | 子命令 | 列出目前分支，以及暫存、未暫存和未追蹤的檔案。 |

**執行後會看到什麼**

```output
On branch <分支名稱>
Untracked files:
        analyze.py
```

**常見錯誤** `not a git repository`。先切換到 repo 資料夾。`Untracked files` 表示 Git 還沒開始追蹤該檔案，可以用 `add` 選進暫存區。

### git diff

**用途** 查看已追蹤的檔案在工作區有哪些改動還沒進暫存區。

```git
git diff
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `diff` | 子命令 | 把工作區和暫存區比對，顯示還沒暫存的差異。 |

**執行後會看到什麼**

```output
（已追蹤檔案的差異節錄）
-print("Hello Git")
+print("Hello from Linux")
```

**常見錯誤** 沒有輸出。全新檔案還沒追蹤時，這個指令也不會列出。先看 `git status`。已暫存的差異可用 `git diff --staged` 查看。

### git add

**用途** 把選定檔案目前的內容放入暫存區。

```git
git add analyze.py
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `add` | 子命令 | 把指定內容放入暫存區。 |
| `analyze.py` | 引數 | 要加入暫存區的檔案路徑。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。再次執行 git status 會看到 Changes to be committed。）
```

**常見錯誤** `pathspec 'analyze.py' did not match any files`。確認檔案已存檔，且目前在正確的資料夾。

在 Windows 上 `add` 時，如果看到 `LF will be replaced by CRLF the next time Git touches it`，這是提醒，不是錯誤。Git 存進版本紀錄的仍是 LF，只有你這台 Windows 電腦上的工作區檔案之後會換成 CRLF。

### git commit

**用途** 把暫存區的內容存成一個本機版本。

```git
git commit -m "Add example to check sync"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 |  |
| `commit` | 子命令 | 把暫存區的內容存成一個版本 |
| `-m` | 選項（短） | message，表示接下來是這次 commit 的說明 |
| `" "` | 字串邊界 | 讓說明裡的空格不被切開 |
| `Add example to check sync` | 字串資料 | 說明本次為什麼新增檔案。 |

**執行後會看到什麼**

```output
[<分支名稱> <commit 雜湊值>] Add example to check sync
 1 file changed, 1 insertion(+)
```

**常見錯誤** `Author identity unknown`。回到本頁的 [git config user.name](#git-config-user-name) 和 [git config user.email](#git-config-user-email)。若顯示 `nothing to commit`，先用 `git status` 確認暫存區裡有要存的改動。

練習時一次只改一件事。說明寫「為什麼改」。例如為了驗證兩台電腦有同步，這次加一個可執行的範例。

每天結束工作前，記得 push。還沒 push 的 commit 只存在你自己的電腦上，伺服器的備份救不回來。

## Windows｜push 到遠端

> [!IMPORTANT]
> `git push` 和 `git pull` 可能會停下來等你輸入密碼。每次只貼一行，等提示出現再輸入。PowerShell 一次貼多行時，上一行結尾的換行字元可能被密碼提示讀走，等於送出空密碼，造成認證失敗。

### git push

**用途** 把本機的 commit 送到遠端。

```git
git push
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `push` | 子命令 | 把本機的 commit 寫到對應的遠端分支。 |

**執行後會看到什麼**

```output
To <平台網址>/<你的帳號>/<repo 名稱>.git
   <commit 雜湊值>..<commit 雜湊值>  <分支名稱> -> <分支名稱>
```

**常見錯誤** `non-fast-forward`。遠端有本機還沒有的 commit。先看[出錯時怎麼救](troubleshooting.html#push-被拒絕)。`Authentication failed` 時，請見實驗室內部平台上的環境說明。

如果是你剛建立的新分支，還沒有連到對應的遠端分支，請看[第一次 push 新分支](collaboration.html#git-push-u-origin)。

### git -c credential.helper= push

**用途** 送出 commit，並停用這一次的密碼輔助程式。

```git
git -c credential.helper= push
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 |  |
| `-c` | 全域選項 | 只對這一次執行套用一個設定，不會寫進任何設定檔 |
| `credential.helper` | 設定名稱 | 負責記住密碼的輔助程式 |
| `=` | 指定符號 | 把右邊的設定值指定給左邊的設定名稱 |
| （空白） | 設定值：空字串 | 清空這一次的密碼輔助程式清單 |
| `push` | 子命令 | 把本機的 commit 送到遠端 |

**位置決定歸屬**。`-c` 放在 `push` 前，是 git 本身的全域選項。放在後面，shell 仍會傳入同樣的片段，但 Git 會把它當作 `push` 的選項。`push` 不接受 `-c`。

**執行後會看到什麼**

```output
To <平台網址>/<你的帳號>/<repo 名稱>.git
   <commit 雜湊值>..<commit 雜湊值>  <分支名稱> -> <分支名稱>
```

**常見錯誤** `Authentication failed`。這次可能需要重新輸入認證資訊。若不知道該使用什麼，請見實驗室內部平台上的環境說明。

空字串會清空本次的密碼輔助程式清單。這個設定不會改寫設定檔，也不會刪除之前已儲存的登入資訊。

## Linux｜pull 並執行

第一次在 Linux 用同一個 repo 時，先照 [git clone](#git-clone) 取得 repo。切換到 repo 資料夾後，照 [git config user.name](#git-config-user-name) 起的三個設定再做一次，再開始操作。

> [!IMPORTANT]
> 如果這台 Linux 主機是多人共用同一個系統帳號，請先建立以自己帳號命名的資料夾，在裡面 clone，不要跟其他人的 repo 放在同一層。在共用帳號上，`pull` 和 `push` 都加上 `-c credential.helper=`，避免密碼被存進這個帳號，讓其他人也能使用。

建立並進入自己的資料夾：

```bash
mkdir -p "<你的帳號>"
```

```bash
cd "<你的帳號>"
```

在共用帳號上取回更新：

```git
git -c credential.helper= pull
```

### git pull

**用途** 取回遠端更新，並整合進目前的分支。

```git
git pull
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `pull` | 子命令 | 先取回遠端版本，再整合進目前的分支。 |

**執行後會看到什麼**

```output
Updating <commit 雜湊值>..<commit 雜湊值>
Fast-forward
 analyze.py | 1 +
 1 file changed, 1 insertion(+)
```

**常見錯誤** `CONFLICT`。本機與遠端改到彼此重疊的位置。請看[衝突](collaboration.html#衝突)。若顯示 `Already up to date.`，目前已同步。

### python analyze.py

**用途** 在 Linux 主機執行剛剛同步的 Python 程式。

```bash
python analyze.py
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `python` | 程式 | 啟動已啟用環境裡的 Python。 |
| `analyze.py` | 引數 | 要執行的程式檔案路徑。 |

**執行後會看到什麼**

```output
Hello Git
```

**常見錯誤** `python: command not found`。先啟用課堂提供的 Python 環境。環境如何設定，請見實驗室內部平台上的環境說明。

## 檢查版本紀錄

### git log

**用途** 從最新的 commit 開始讀這個分支的版本紀錄。

```git
git log
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `log` | 子命令 | 顯示 commit 雜湊值、作者、日期和說明。 |

**執行後會看到什麼**

```output
commit <commit 雜湊值>

    Add example to check sync
```

**常見錯誤** 不知道怎麼離開畫面。Git 可能用分頁工具顯示紀錄，按 `q` 回到 shell。
