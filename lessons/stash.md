# 暫存改動

stash 可以在本機暫時收起還沒 commit 的改動。它是另一個暫放位置。基本操作裡的暫存區則放的是下一個 commit 要存的內容。

## git stash push

**用途** 暫時收起已追蹤檔案的改動，並加上一句說明。

```git
git stash push -m "Pause plot changes"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `stash` | 子命令 | 管理暫時收起的本機改動。 |
| `push` | 引數 | 指定 stash 的動作，把改動收起來。 |
| `-m` | 選項（短） | 指定這次 stash 的說明。 |
| `" "` | 字串邊界 | 保留說明中的空格。 |
| `Pause plot changes` | 選項值、字串資料 | 讓你日後辨識這一筆 stash。 |

**執行後會看到什麼**

```output
Saved working directory and index state On <分支名稱>: Pause plot changes
```

**常見錯誤** `No local changes to save`。先用 `git status` 確認是否有改動。預設只會收起已追蹤檔案的改動。

## git stash list

**用途** 查看這個 repo 在本機收起的改動。

```git
git stash list
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `stash` | 子命令 | 管理暫時收起的本機改動。 |
| `list` | 引數 | 指定 stash 列出目前保留的項目。 |

**執行後會看到什麼**

```output
stash@{0}: On <分支名稱>: Pause plot changes
```

**常見錯誤** 沒有輸出時，先確認目前位於原來的 repo。stash 留在本機的這個 repo 裡。

## git stash pop

**用途** 把最新的 stash 放回工作區，成功後移除該筆 stash。

```git
git stash pop
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `stash` | 子命令 | 管理暫時收起的本機改動。 |
| `pop` | 引數 | 指定 stash 放回最新的一筆改動。 |

**執行後會看到什麼**

```output
（列出放回的改動，並顯示 Dropped refs/stash@{0}。）
```

**常見錯誤** 套用時出現 `CONFLICT`。Git 會保留這筆 stash。先[辨認衝突標記](collaboration.html#衝突)，留下正確內容並刪除標記。用 `git status` 檢查工作區，再決定何時暫存並 commit。

開始前先用 `git status` 看看目前分支和工作區。
