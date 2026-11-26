# rebase

> [!WARNING]
> **只能用在還沒 push 的 commit 上。已經 push 的東西，一律用 `revert`。**

rebase 會以另一個 commit 為起點，依序重新套用目前分支上的改動。被重做的 commit 會有新的雜湊值。先確認要重做的 commit 都只留在本機。

## git rebase

先用 `git status` 確認工作區沒有未處理的改動。檢查目前分支及作為新起點的分支。

**用途** 把目前分支尚未 push 的 commit 接到指定分支後面。

```git
git rebase "<分支名稱>"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `rebase` | 子命令 | 變更起點，再依序套用目前分支的改動。 |
| `" "` | 字串邊界 | 保留替換後的名稱為一個片段。 |
| `<分支名稱>` | 引數 | 要當作新起點的分支。 |

**執行後會看到什麼**

```output
Successfully rebased and updated refs/heads/<分支名稱>.
```

**常見錯誤** `cannot rebase: You have unstaged changes`。先確認並收起工作區的改動。如果出現 `CONFLICT`，解決後再決定繼續或取消。

## git rebase --continue

**用途** 處理衝突並暫存檔案後，繼續已暫停的 rebase。

```git
git rebase --continue
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `rebase` | 子命令 | 操作現有的 rebase。 |
| `--continue` | 選項（長） | 接著套用尚未完成的 commit。 |

**執行後會看到什麼**

```output
（可能先開啟編輯器。完成時會顯示 Successfully rebased and updated。）
```

**常見錯誤** 仍有未解決的衝突。先保留正確內容、移除衝突標記，再對每個修好的檔案執行 `git add`。

## git rebase --abort

**用途** 取消尚未完成的 rebase，回到操作開始前。

```git
git rebase --abort
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `rebase` | 子命令 | 操作現有的 rebase。 |
| `--abort` | 選項（長） | 中止並回到原本的分支位置。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。用 git status 確認。）
```

**常見錯誤** `no rebase in progress`。先用 `git status` 確認是否還有進行中的 rebase。
