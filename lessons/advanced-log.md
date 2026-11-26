# 進階 git log

## git log --oneline --graph --all

**用途** 把本機知道的分支和 tag 的版本紀錄畫成簡圖。

```git
git log --oneline --graph --all
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `log` | 子命令 | 讀取版本紀錄。 |
| `--oneline` | 選項（長） | 每個 commit 只顯示一行。 |
| `--graph` | 選項（長） | 用終端機字元畫出分支和合併。 |
| `--all` | 選項（長） | 顯示本機可參照的所有分支和 tag 的歷史。 |

**執行後會看到什麼**

```output
* <commit 雜湊值> Adjust plot labels
| * <commit 雜湊值> Add example to check sync
|/
* <commit 雜湊值> Start practice
```

**常見錯誤** 找不到遠端的新 commit。這個指令讀的是本機知道的紀錄。先依[基本操作](basics.html#git-pull)取得遠端更新。

## git log -p

**用途** 查看某個檔案在每個 commit 裡的改動。

```git
git log -p -- analyze.py
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `log` | 子命令 | 顯示版本紀錄。 |
| `-p` | 選項（短） | 也顯示每個 commit 帶來的差異。 |
| `analyze.py` | 引數 | 要查的檔案路徑。 |

Git 會把 `--` 後面的內容當成路徑。

**執行後會看到什麼**

```output
commit <commit 雜湊值>

    Add example to check sync

+print("Hello Git")
```

**常見錯誤** 沒有輸出。確認路徑，以及這個檔案曾在目前的分支上被 commit。分頁工具可按 `q` 離開。
