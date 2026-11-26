# .gitignore 寫法

在 repo 根目錄建立 `.gitignore`，每行寫一條規則。Git 會用規則略過符合條件的未追蹤檔案。

```gitignore
# 編譯產物
/build/
*.o

# 保留練習用的說明檔
*.log
!readme.log
```
| 寫法 | 作用 |
| --- | --- |
| `# 說明` | 註解。空白行也會略過。 |
| `/build/` | 只比對 repo 根目錄的 build 資料夾。 |
| `*.o` | 比對以 .o 結尾的檔案。 |
| `*.log`、`!readme.log` | 先忽略 .log，再把 readme.log 排除在忽略規則外。 |

對同一個路徑有多條相符規則時，以最後符合的規則為準。整個上層資料夾若已被忽略，不能只靠 `!` 把裡面單一檔案加回來。已追蹤的檔案仍然會被追蹤。

## git check-ignore -v

**用途** 確認哪一條忽略規則擋住指定路徑。

```git
git check-ignore -v build/result.o
```

| 片段 | 名詞 | 作用 |
| --- | --- | --- |
| `git` | 程式 | 啟動 Git。 |
| `check-ignore` | 子命令 | 查指定路徑是否符合忽略規則。 |
| `-v` | 選項（短） | 顯示規則所在的檔案、行號和內容。 |
| `build/result.o` | 引數 | 要檢查的檔案路徑。 |

**執行後會看到什麼**

```output
.gitignore:2:/build/    build/result.o
```

**常見錯誤** 沒有輸出。確認檔案是否已被追蹤，或路徑是否符合規則。

研究資料和憑證仍應放在 repo 外。
