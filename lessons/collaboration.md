# 協作

## 分支

branch 就是分支。它記住一條開發路線目前最新的 commit。開新分支時，兩條路線從同一個 commit 開始。之後每條分支可以各自累積版本。

![兩條分支共享原有的 commit，此後各自加入新的 commit](assets/branches.svg)

用 `switch` 切換分支。`checkout` 同時有切換分支和還原檔案兩種用法。`switch` 專門處理切換分支。

### git switch -c

**用途** 從目前的 commit 建立新分支，並立刻切換過去。

```git
git switch -c "<分支名稱>"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `switch` | 子命令 | 切換分支。 |
| `-c` | 選項（短） | create，先建立新分支。 |
| `" "` | 字串邊界 | 把替換後的名稱作為一個片段。 |
| `<分支名稱>` | 選項值 | 新分支的名稱。請換成練習用的分支名稱。 |

**執行後會看到什麼**

```output
Switched to a new branch '<分支名稱>'
```

**常見錯誤** `a branch named ... already exists`。這個名字已用過。要回到現有分支，執行 `git switch "<分支名稱>"`，省略 `-c`。若看到 `'switch' is not a git command`，代表這台電腦的 Git 早於 2.23 版。舊版改用 `git checkout -b "<分支名稱>"` 建立並切換到新分支，用 `git checkout "<分支名稱>"` 切換到已存在的分支。

### git push -u origin

**用途** 第一次把目前分支送到遠端，並記住兩邊分支的對應關係。

```git
git push -u origin "<分支名稱>"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `push` | 子命令 | 把本機分支的 commit 送到遠端。 |
| `-u` | 選項（短） | 設定上游分支，讓 Git 記住後續預設跟哪條遠端分支同步。 |
| `origin` | 引數 | clone 時 Git 通常建立的遠端名稱。 |
| `" "` | 字串邊界 | 把分支名稱保留為一個片段。 |
| `<分支名稱>` | 引數 | 要送到遠端的本機分支。 |

**執行後會看到什麼**

```output
 * [new branch]      <分支名稱> -> <分支名稱>
branch '<分支名稱>' set up to track 'origin/<分支名稱>'.
```

**常見錯誤** `src refspec ... does not match any`。確認分支名稱正確，而且分支上已有 commit。認證資訊請見實驗室內部平台上的環境說明。

接下來在這個分支工作時，可以直接執行 `git push` 或 `git pull`。一次只貼一行，等認證輸入完成。

## 合併請求

合併請求是把一個分支的改動提出來，請其他人檢查，再整合到目標分支。

1. 在 Git 平台開啟合併請求。選好改動所在的來源分支和要合進去的目標分支。
2. 看差異並留言。要補改動時，仍在來源分支 commit 並 push。
3. 確認內容後，在平台上合併。

![預留合併請求操作截圖](assets/screenshot-placeholder.svg)

## 衝突

合併時，兩個分支若改到同一段，Git 可能會請你決定怎麼整合。以下是用 `pull` 合併遠端改動時，檔案裡可能出現的樣子。

```output
<<<<<<< HEAD
print("Hello Git")
=======
print("Hello from Linux")
>>>>>>> <分支名稱>
```

- 從 `<<<<<<<` 到 `=======` 是自己的版本，也就是目前分支的內容。
- 從 `=======` 到 `>>>>>>>` 是別人的版本，也就是要合進來的內容。

留下正確的內容。可以選其中一邊，也可以把兩邊整合起來。刪除三行標記，存檔並檢查程式。

### git add｜標記衝突已處理

**用途** 把處理完衝突的檔案加入暫存區，讓 Git 知道這個檔案已經解決。

```git
git add analyze.py
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `add` | 子命令 | 暫存解決後的內容。 |
| `analyze.py` | 引數 | 剛解決衝突的檔案路徑。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。用 git status 查看其他檔案是否還有衝突。）
```

**常見錯誤** 還有 `unmerged paths`。處理每一個有衝突的檔案，存檔後重複此步。

### git commit｜完成合併

**用途** 把已解決的衝突與整合結果存成合併 commit。

```git
git commit
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `commit` | 子命令 | 在合併完成前儲存這次整合。 |

**執行後會看到什麼**

```output
（Git 會開啟編輯器。確認合併說明，存檔並關閉。）
```

**常見錯誤** `Committing is not possible because you have unmerged files`。用 `git status` 查出仍有衝突的檔案，解決後先 `add`。


完成合併後，單獨執行 [git push](basics.html#git-push)，把合併結果送到遠端。
