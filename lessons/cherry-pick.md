# 挑選 commit

cherry-pick 把指定的 commit 帶來的改動，套用到目前的分支。Git 通常會在這個分支建立一個新的 commit。

## git cherry-pick

先檢查目前分支是目標分支。用 [git log --oneline](troubleshooting.html#git-log-oneline) 找出要套用的 commit。

**用途** 把一筆普通 commit 的改動帶到目前的分支。

```git
git cherry-pick "<commit 雜湊值>"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `cherry-pick` | 子命令 | 套用指定 commit 帶來的改動。 |
| `" "` | 字串邊界 | 保留替換後的雜湊值為一個片段。 |
| `<commit 雜湊值>` | 引數 | 要套用的 commit 的識別碼。 |

**執行後會看到什麼**

```output
[<分支名稱> <commit 雜湊值>] Add example to check sync
 1 file changed, 1 insertion(+)
```

**常見錯誤** `bad revision`。確認雜湊值存在於本機的紀錄。遇到 `CONFLICT`，先閱讀[衝突標記](collaboration.html#衝突)。修好並暫存各檔案後，繼續或取消這次操作。

## git cherry-pick --continue

**用途** 處理衝突後，繼續這次尚未完成的 cherry-pick。

```git
git cherry-pick --continue
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `cherry-pick` | 子命令 | 操作目前的 cherry-pick。 |
| `--continue` | 選項（長） | 繼續套用改動。 |

**執行後會看到什麼**

```output
（可能先開啟編輯器。完成後會顯示新的 commit 雜湊值。）
```

**常見錯誤** `unmerged files`。用 `git status` 查出尚未解決的檔案。修好後先對該檔案執行 `git add`。

## git cherry-pick --abort

**用途** 取消正在進行的 cherry-pick，回到開始前的狀態。

```git
git cherry-pick --abort
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `cherry-pick` | 子命令 | 操作目前的 cherry-pick。 |
| `--abort` | 選項（長） | 取消這次尚未完成的操作。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。用 git status 確認狀態。）
```

**常見錯誤** `no cherry-pick or revert in progress`。Git 目前沒有能取消的 cherry-pick。用 `git status` 查狀態。
