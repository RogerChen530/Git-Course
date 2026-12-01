# 基本速查表

## 取得 repo、存版本與同步

| 用途 | 指令 |
|---|---|
| 複製遠端 repo | `git clone "<平台網址>/<你的帳號>/<repo 名稱>.git"` |
| 進入本機 repo | `cd "<repo 名稱>"` |
| 只設定這個 repo 的作者名稱 | `git config user.name "..."` |
| 只設定這個 repo 的作者郵件 | `git config user.email "..."` |
| 只設定這個 repo 的 pull 用合併整合 | `git config pull.rebase false` |
| 查看改動狀態 | `git status` |
| 查看尚未暫存的差異 | `git diff` |
| 暫存指定檔案 | `git add analyze.py` |
| 把暫存內容存成版本 | `git commit -m "Add example to check sync"` |
| 在 Windows 送出版本 | `git push` |
| 這次送出版本時停用密碼輔助程式 | `git -c credential.helper= push` |
| 開始工作前或到 Linux 時取回更新 | `git pull` |
| 在多人共用的 Linux 帳號上取回更新 | `git -c credential.helper= pull` |
| 在 Linux 執行程式 | `python analyze.py` |

## 檢查與復原

| 用途 | 指令 |
|---|---|
| 讀取版本紀錄 | `git log` 或 `git log --oneline` |
| 捨棄未暫存的改動 | `git restore analyze.py` |
| 修改還沒 push 的最後一個 commit | `git commit --amend` |
| 撤銷已經 push 的 commit | `git revert "<commit 雜湊值>"` |
| push 被拒絕 | 先 `git pull`，處理衝突後單獨執行 `git push`。 |

| 用途 | PowerShell | bash |
|---|---|---|
| 查看檔案大小 | `Get-ChildItem analyze.py` | `ls -lh analyze.py` |

Git 早於 2.23 版時，`git restore analyze.py` 改用 `git checkout -- analyze.py`。

研究資料、編譯產物、密碼和 API key 留在 repo 外。需要認證的指令一次只貼一行。每天結束工作前 push。
