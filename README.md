# 子育てwiki（試作）

育児情報を体系的にまとめた、みんなが見られるオープンなデータベースの試作です。収益は目的にしません。

- 記事はカテゴリごとのフォルダに、1記事1Markdownで置きます（`src/content/docs/`）
- カテゴリは妊娠・出産を含む14分類（案）。対象月齢は各記事の冒頭に書きます
- 新しい記事は `src/content/docs/meta/article-template.md` の型で書きます
- 編集方針の案は `src/content/docs/meta/editorial-policy.md`

未決定: ライセンス、対象年齢の範囲、サイト名。公開先はGitHub Pages（https://dadadadannaman.github.io/kosodate-wiki/）。最初の記事は「離乳食はいつから始めるか」。

## 手元で見る（Windows）

Node.js（npm付き）が必要です: `winget install OpenJS.NodeJS.LTS`

```powershell
npm install
npm run dev
```

表示された `http://localhost:4321` をブラウザで開きます。止めるときは `Ctrl + C`。

## ビルド確認

```powershell
npm run build
```

公開サイト: https://dadadadannaman.github.io/kosodate-wiki/

