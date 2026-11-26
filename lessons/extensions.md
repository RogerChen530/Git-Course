# 拓展平台

## 可以放心自學

| 項目 | 用在什麼時候 |
|---|---|
| [stash](stash.html) | 要暫時收起手邊還沒 commit 的改動。 |
| [cherry-pick](cherry-pick.html) | 要把某一筆 commit 的改動帶到目前分支。 |
| [git log 的進階用法](advanced-log.html) | 要看分支如何分開，以及某個檔案怎麼改。 |
| [tag](tags.html) | 要替重要版本貼上一個固定名稱。 |
| [.gitignore 寫法](ignore-patterns.html) | 要確認哪些檔案會被 Git 忽略。 |

## 用之前要先懂

> [!IMPORTANT]
> 這兩個指令會改變本機的版本紀錄。**只能用在還沒 push 的 commit 上。已經 push 的東西，一律用 `revert`。**

- [rebase](rebase.html) 會在新的起點重做本機的 commit。
- [reset 的模式](reset.html) 會移動目前分支指向的 commit。不同模式會影響不同區域。

## 永遠不要用

`git push --force` 會強制更新遠端分支，可能把其他人已經推上去的 commit 從分支歷史移除。
