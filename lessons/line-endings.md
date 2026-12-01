# 換行字元

## Windows 和 Linux 的換行

Windows 文字檔慣用 CRLF，由 CR（回到行首）和 LF（換到下一行）組成。Linux 慣用 LF。文字編輯器通常可以切換兩種格式。

在 Windows 寫的 `.sh`，也就是 shell 指令稿，直接搬到 Linux 執行時，bash 可能會把多出來的 CR 當成指令內容。

```output
run.sh: line 2: $'date\r': command not found
```

`date` 後面黏著一個 CR，bash 把整串 `date\r` 當成指令名稱，所以找不到。只印文字的那幾行看起來正常，是因為多出來的 CR 在終端機上看不見。

如果用 `./run.sh` 執行，第一行的 `#!/usr/bin/env bash` 也會多一個 CR，可能看到 `/usr/bin/env: 'bash\r': No such file or directory`。

## 用 .gitattributes 指定 LF

在 repo 根目錄放一個 `.gitattributes`。這是用來指定檔案屬性的文字檔。在裡面加上這一行。

```gitattributes
*.sh text eol=lf
```

| 片段 | 作用 |
|---|---|
| `*.sh` | 符合所有以 `.sh` 結尾的檔案。 |
| `text` | 讓 Git 把符合規則的檔案當成文字。 |
| `eol=lf` | Git 把檔案取到工作區時使用 LF。 |

如果該檔案已存在，用編輯器加上新的一行。兩種 shell 的寫法如下，適用於建立新的檔案。

### PowerShell｜Set-Content

**用途** 建立新的 .gitattributes，寫入 shell 指令稿的換行規則。

```powershell
Set-Content -Encoding ascii -Path .gitattributes -Value "*.sh text eol=lf"
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `Set-Content` | 程式 | PowerShell 用來寫入文字檔的指令。 |
| `-Encoding` | 選項 | 選擇檔案編碼。 |
| `ascii` | 選項值 | 這一行只含 ASCII 字元。 |
| `-Path` | 選項 | 指定要寫入的路徑。 |
| `.gitattributes` | 選項值 | 要寫入的檔案。 |
| `-Value` | 選項 | 指定要寫入的內容。 |
| `" "` | 字串邊界 | 保留規則裡的空格。 |
| `*.sh text eol=lf` | 選項值、字串資料 | 寫進檔案的整行規則。 |

**執行後會看到什麼**

```output
（成功時通常沒有輸出。打開 .gitattributes 可以看到規則。）
```

**常見錯誤** 原來的規則被蓋掉了。這個指令適用於新增檔案。已有檔案時請用編輯器附加一行。

### bash｜echo

**用途** 建立新的 .gitattributes，寫入相同的換行規則。

```bash
echo "*.sh text eol=lf" > .gitattributes
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `echo` | 程式 | 輸出一行文字。 |
| `" "` | 字串邊界 | 保留規則裡的空格。 |
| `*.sh text eol=lf` | 引數、字串資料 | 交給 echo 的文字。 |
| `.gitattributes` | 路徑 | bash 將 `>` 左邊的輸出寫進這個檔案。 |

**執行後會看到什麼**

```output
（文字寫進 .gitattributes，終端機不會印出規則。）
```

**常見錯誤** 原來的規則被蓋掉了。`>` 會覆寫既有檔案。已有檔案時請用編輯器附加一行。

## 用 Git 傳遞檔案

把 `.gitattributes` 跟程式一起 `add`、`commit` 並 `push`。Linux 再用 `pull` 取回更新，讓 Git 套用換行規則。直接用檔案傳輸軟體複製檔案時，既有的換行格式也會跟著過去。

如果已追蹤的 `.sh` 還是 CRLF，可以先在編輯器把它存成 LF，再暫存並提交。
