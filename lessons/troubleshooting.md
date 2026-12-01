# 出錯時怎麼救

## 先找你遇到的情況

| 情況 | 指令 | 補充說明 |
|---|---|---|
| 檔案改壞了，還沒 commit | `git restore <檔案>` | 放棄指定檔案尚未暫存的改動。 |
| push 被拒絕 | 先 `git pull`，再 `git push` | 遠端有本機沒有的新 commit。 |
| pull 後出現 `<<<<<<<` | [處理衝突](collaboration.html#衝突) | 要決定留下哪些內容。 |
| 還沒 push，想修改上一個 commit | `git commit --amend` | 只用在還沒 push 的 commit。 |
| 已經 push，想撤銷一個 commit | `git revert <commit 雜湊值>` | 新增一個反向的 commit。 |
| 想讀歷史 | `git log --oneline` | 每行顯示一個 commit。 |

## 檔案改壞了

### git restore

先用 `git diff` 看清楚要丟掉的內容。以下操作會捨棄工作區中尚未暫存的改動。

**用途** 捨棄指定檔案尚未暫存的改動，還原成暫存區的內容。

```git
git restore analyze.py
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `restore` | 子命令 | 還原指定檔案。 |
| `analyze.py` | 引數 | 要還原的檔案路徑。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。再次執行 git status 確認。）
```

**常見錯誤** `pathspec ... did not match any file(s) known to git`。檢查路徑。這個例子需要已被 Git 追蹤的檔案。若看到 `'restore' is not a git command`，代表這台電腦的 Git 早於 2.23 版。舊版改用 `git checkout -- analyze.py`，效果相同。

已放進暫存區的改動，先用 `git restore --staged analyze.py` 退出暫存區。此時檔案內容仍留在工作區，可以再決定要保留或還原。Git 早於 2.23 版時改用 `git reset HEAD analyze.py`。

## push 被拒絕

`non-fast-forward` 表示遠端分支有你本機沒有的新 commit。先 [git pull](basics.html#git-pull)，確認整合成功後再 [git push](basics.html#git-push)。兩次指令分開貼。若發生衝突，先[處理衝突](collaboration.html#衝突)。

### git pull --no-rebase

如果兩邊都有新 commit，而 `git pull` 請你選擇整合方式，可以明確指定合併。已照[基本操作](basics.html#git-config-pull-rebase)設定 `pull.rebase false` 的 repo，不會遇到這個情況。

**用途** 要求 Git 用合併方式整合本機和遠端的更新。

```git
git pull --no-rebase
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `pull` | 子命令 | 取回遠端更新並整合。 |
| `--no-rebase` | 選項（長） | 使用合併方式整合兩份歷史。 |

**執行後會看到什麼**

```output
Merge made by the 'ort' strategy.
```

**常見錯誤** `CONFLICT`。請先處理衝突，再完成合併。合併時若出現編輯器，確認合併說明後存檔關閉。

## 改上一個還沒 push 的 commit

### git commit --amend

> [!IMPORTANT]
> **只能用在還沒 push 的 commit。** 已經 push 的改動請用 `git revert` 撤銷。

**用途** 修改最後一個 commit 的說明，或把新暫存的檔案補進去。

```git
git commit --amend
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `commit` | 子命令 | 儲存這次的版本。 |
| `--amend` | 選項（長） | 用新 commit 取代最後一個 commit。 |

**執行後會看到什麼**

```output
（Git 開啟編輯器。存檔關閉後印出新的 commit 雜湊值。）
```

**常見錯誤** 找不到想補的檔案。先用 `git status` 確認檔案已透過 `git add` 進入暫存區。

## 撤銷已經 push 的 commit

### git revert

**用途** 新增一個反向的 commit，撤銷先前某個 commit 的改動。

```git
git revert "<commit 雜湊值>"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `revert` | 子命令 | 建立反向的 commit，保留原來的版本紀錄。 |
| `" "` | 字串邊界 | 替換代稱時，讓內容留在同一對引號內。 |
| `<commit 雜湊值>` | 引數 | 要撤銷的 commit。用下面的 git log --oneline 找出它。 |

**執行後會看到什麼**

```output
[<分支名稱> <commit 雜湊值>] Revert "Add example to check sync"
```

**常見錯誤** `bad revision`。先確認雜湊值。如果撤銷時發生衝突或遇到合併 commit，請講師一起確認改動。

Git 可能會開啟編輯器。確認說明、存檔關閉後，再用 `git status` 檢查。確認無誤後單獨執行 [git push](basics.html#git-push)。

## 讀歷史

### git log --oneline

**用途** 讓版本紀錄中的每個 commit 只佔一行。

```git
git log --oneline
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `log` | 子命令 | 顯示版本紀錄。 |
| `--oneline` | 選項（長） | 只顯示縮短的雜湊值與說明的第一行。 |

**執行後會看到什麼**

```output
<commit 雜湊值> Add example to check sync
```

**常見錯誤** 畫面停在分頁工具時，按 `q` 離開。

雜湊值是 commit 的識別碼。上面顯示的是縮短版。只要它在這個 repo 裡能唯一指向一個 commit，就可以交給 `git revert` 使用。

## 伺服器的資料遺失時

實驗室的 Git 平台有定期備份。萬一伺服器的資料遺失，講師會從備份還原，並公告還原到哪一個時間點。

你電腦上的每一個 clone，都是一份完整的版本紀錄。還原之後，備份時間點之後才 push 的 commit 可能不見了，但只要它還在你的 clone 裡，就能再 push 一次補回來。所以：

- 收到通知之前，**不要刪除本機的 repo 資料夾**，也不要重新 clone 蓋掉它。
- 依照講師的指示 `git pull`，再單獨執行 `git push`，把伺服器上缺少的 commit 補回去。
- 還沒 push 的改動、沒有 commit 的檔案，伺服器從來沒有收到過，備份也救不回來。

研究資料不放在 Git 裡，所以 Git 平台的備份不包含研究資料。研究資料的存放與備份，依照講師的資料存放規範。

## 不要碰的指令

`git reset --hard`、`git push --force`、`git rebase`。第一次練習遇到看似需要這些指令的情況，先找人問。
