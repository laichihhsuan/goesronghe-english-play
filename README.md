# 融禾班英語互動樂園

三年級至六年級英語互動練習網頁（純靜態前端，支援離線與線上部署）。

## GitHub 連結 Cloudflare Workers 部署步驟

### 1. 上傳至 GitHub Repository
* GitHub 網頁版單次上傳上限為 100 個檔案，本專案各學期圖片資料夾均不超過 70 個檔案，可分批拖曳至 Repository 根目錄上傳：
  * **根目錄檔案**：`index.html`、`app.js`、`data.js`、`styles.css`、`wrangler.jsonc`、`README.md`
  * **圖片資料夾（每批拖曳 1 個資料夾）**：`ww1`（64 檔）、`ww2`（66 檔）、`ww3`（51 檔）、`ww4`（48 檔）、`ww5`（53 檔）、`ww6`（54 檔）、`ww7`（51 檔）、`ww8`（44 檔）
  * （若使用 GitHub Desktop，可直接一次將整個資料夾 Commit 並 Push。）

### 2. 在 Cloudflare Workers 連結並部署
1. 登入 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create**。
2. 選擇 **Import a repository**，授權並選取剛剛建立的 GitHub Repository。
3. 建置設定如下：
   * **Build command（建置指令）**：**留空**
   * **Deploy command（部署指令）**：維持預設 **`npx wrangler deploy`**
4. 點選 **Create and deploy**，等待約 1 分鐘即可取得專屬的 `*.workers.dev` 網址。
