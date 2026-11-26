# 核心觀念

## 本機和遠端是兩份

repo（repository）是存放程式碼與版本紀錄的地方。本機 repo 在自己的電腦上。遠端 repo 在實驗室 Git 平台上。

![commit 先存在本機 repo，push 之後遠端 repo 才有這份 commit](assets/local-remote.svg)

`commit` 把改動存進本機的版本紀錄。`push` 後，別人才看得到這份 commit。另一台電腦用 `pull` 取回遠端更新。

## 檔案會經過三個區域

![工作區經 add 進暫存區，再經 commit 進版本紀錄](assets/three-areas.svg)

1. **工作區**。你在資料夾裡讀寫的檔案。
2. **暫存區**。用 `add` 選進去的內容，等著放進下一個版本。
3. **版本紀錄**。用 `commit` 儲存的版本快照。

如果你在 `add` 之後又改了檔案，新的改動仍在工作區。要把它存進同一個 commit，就再執行一次 `add`。

## commit 是快照，歷史只會往上疊加

![新增、修改與刪除檔案各存成一個 commit，先前的快照仍留在歷史裡](assets/snapshots.svg)

每個 commit 都記住當時整份 repo 的檔案內容。在一般的新增 commit 流程中，版本會一層一層疊上去。

下一個 commit 即使刪掉檔案，舊版本仍留在歷史裡。曾經存進去的研究資料或密碼也一樣。
