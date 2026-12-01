# 什麼東西不能 commit

## 資料不放在 repo 資料夾裡

repo 只放程式碼。練習需要的版控設定和使用說明可跟程式放在一起。研究資料不要放進 repo，也不要上傳到實驗室的 Git 平台。研究資料存放在哪裡，依照講師的資料存放規範。

程式可用引數或設定檔讀取資料路徑。Windows 和 Linux 的資料路徑不同。路徑若寫死在程式裡，換一台電腦就可能找不到檔案。

### 從 repo 外讀入資料

這個例子假設 `analyze.py` 本身有提供 `--input`。

**用途** 執行分析程式，並指定另外存放的研究資料檔。

```git
python analyze.py --input "<資料路徑>/1abc.pdb"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `python` | 程式 | 啟動 Python。 |
| `analyze.py` | 引數 | 要執行的程式檔案路徑。 |
| `--input` | 選項（長） | 指定程式使用哪一份資料。 |
| `" "` | 字串邊界 | 保留資料路徑中的空格。 |
| `<資料路徑>/1abc.pdb` | 選項值 | 資料檔的路徑。請替換資料路徑代稱。 |

**執行後會看到什麼**

```output
（由分析程式決定。例如成功時可顯示「已讀入 1abc.pdb」。）
```

**常見錯誤** `FileNotFoundError`。確認資料路徑和檔案名稱。如果程式不認得 `--input`，查該程式的使用方式。

引號內要換成這台電腦實際使用的資料路徑。

## 歷史會永久保存

只要 repo 保留版本歷史，曾經 commit 的檔案就可能從舊版本找到。把大檔案或密碼從最新版本刪掉，舊 commit 依然留在歷史裡。

- **研究資料**。原始資料、分析輸出、大型資料檔。
- **編譯產物**。執行檔、`*.o` 等，可用程式碼重新建出來的檔案。
- **密碼和 API key**。API key 是用來取得某項服務存取權的憑證。

若密碼或 API key 已經送到遠端，請立即告知講師並更換或撤銷該憑證。

## git add . 容易把多餘的檔案一起加進去

### git add .

**用途** 把目前資料夾及其子資料夾裡符合條件的改動放進暫存區。

```git
git add .
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `add` | 子命令 | 把指定內容放入暫存區。 |
| `.` | 路徑、引數 | 代表目前資料夾。Git 會處理這裡和子資料夾內的新增、修改與刪除。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。可用 git status 看有哪些檔案進了暫存區。）
```

**常見錯誤** 發現多加了檔案。先停在 commit 前，用 `git status` 確認暫存內容。用 `git restore --staged analyze.py` 可讓指定檔案退出暫存區，工作區內容會保留。Git 早於 2.23 版時改用 `git reset HEAD analyze.py`。

平常用 `git add analyze.py` 這種寫法，只把確認過的檔案加進去。

## .gitignore 是最後一道防線

`.gitignore` 是一個文字檔，列出 Git 應忽略的未追蹤檔案。每行寫一條規則。下面是放在 repo 根目錄的範例。

```gitignore
build/
*.o
*.exe
.env
```

- `build/` 對應名為 `build` 的資料夾。
- `*.o` 和 `*.exe` 對應有這些副檔名的檔案。
- `.env` 對應名為 `.env` 的檔案。

已被 Git 追蹤的檔案仍會出現在版本紀錄。資料和憑證從一開始就放在 repo 外。更多規則請看 [.gitignore 寫法](ignore-patterns.html)。

## 查看檔案大小

**Windows 檔案總管**。對檔案按右鍵，選「內容」，看「大小」。

### PowerShell｜Get-ChildItem

**用途** 在 PowerShell 顯示檔案列表和大小。

```powershell
Get-ChildItem analyze.py
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `Get-ChildItem` | 程式 | PowerShell 用來列出檔案或資料夾的指令。 |
| `analyze.py` | 引數 | 要查看的檔案路徑。 |

**執行後會看到什麼**

```output
Length Name
------ ----
    19 analyze.py
```

**常見錯誤** `Cannot find path`。確認檔案所在的位置。`Length` 的單位是位元組。

### bash｜ls -lh

**用途** 在 bash 顯示檔案資訊和容易閱讀的大小。

```bash
ls -lh analyze.py
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `ls` | 程式 | 列出檔案或資料夾。 |
| `-lh` | 選項（短） | 把 `-l`（長格式）和 `-h`（可讀的大小單位）兩個短選項合寫。 |
| `analyze.py` | 引數 | 要查看的檔案路徑。 |

**執行後會看到什麼**

```output
（大小和檔名節錄）
19  analyze.py
```

**常見錯誤** `No such file or directory`。確認目前所在的資料夾和檔案名稱。
