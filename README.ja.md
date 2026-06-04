# AI Proposal Kit

営業、AI受託、AX支援、営業代行向けのOSS提案書ジェネレーターです。

見込み顧客の情報を入力すると、以下をまとめて生成します。

- 顧客課題の整理
- AI/AXで改善できるポイント
- Before / After
- 導入メリット
- 概算費用
- 導入ステップ
- 成果指標/KPI
- 商談時のトークスクリプト
- Instagram DM、X DM、問い合わせフォーム営業文、お礼メール、再アプローチ文

APIキーがなくてもモック生成で動くため、審査員やGitHub訪問者がすぐに試せます。

## 解決する課題

AI営業やAX支援では、商談メモから提案書、DM文、フォローアップ文、KPI設計まで作る必要があります。毎回ゼロから作ると時間がかかり、担当者ごとに品質もばらつきます。

AI Proposal Kitは、入力フォームとテンプレートから提案準備を標準化し、短時間でデモできる状態にします。

## スクリーンショット枠

公開前に以下のパスへ画像を追加してください。

| 画面 | 推奨パス |
| --- | --- |
| Landing | `public/screenshots/landing.png` |
| Generator | `public/screenshots/generator.png` |
| Templates | `public/screenshots/templates.png` |
| Demo GIF | `public/screenshots/demo.gif` |

## 主な機能

- 顧客情報入力フォーム
- AI提案書生成
- DM/メール文生成
- APIキーなしのモック生成
- OpenAI API対応
- OpenAI互換のローカルLLM対応
- 業界別テンプレート
- localStorage保存
- Markdownコピー/ダウンロード
- ブラウザ印刷によるPDF出力導線
- Docker対応
- GitHub Actionsによるlint/buildチェック
- MIT License

## 想定ユースケース

- AI受託開発の初回提案
- AX支援の商談準備
- 営業代行会社の提案書作成
- 採用代行や不動産営業のテンプレート化
- フリーランスの営業資料作成
- OSS応募やハッカソン審査用デモ

## Quick Start

```bash
git clone https://github.com/kougabit/ai-proposal-kit.git
cd ai-proposal-kit
npm install
cp .env.example .env.local
npm run dev
```

Windows PowerShell:

```powershell
git clone https://github.com/kougabit/ai-proposal-kit.git
cd ai-proposal-kit
npm install
Copy-Item .env.example .env.local
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開きます。

## 環境変数

| 変数 | 必須 | 説明 |
| --- | --- | --- |
| `AI_PROVIDER` | No | `mock`, `openai`, `local`。未設定でAPIキーがない場合はmock。 |
| `OPENAI_API_KEY` | No | OpenAI APIキー。 |
| `OPENAI_MODEL` | No | 既定値は`gpt-4o-mini`。 |
| `LOCAL_LLM_BASE_URL` | No | Ollama/LM StudioなどのOpenAI互換エンドポイント。 |
| `LOCAL_LLM_API_KEY` | No | ローカルLLM用キー。不要なら空。 |
| `LOCAL_LLM_MODEL` | No | 既定値は`llama3.1`。 |
| `NEXT_PUBLIC_GITHUB_URL` | No | ヘッダーのGitHub CTAに使うURL。 |

## 技術構成

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- OpenAI互換API設計
- localStorage
- Docker
- GitHub Actions

## ディレクトリ構成

```txt
src/
  app/
    api/generate/route.ts
    generator/page.tsx
    templates/page.tsx
    about/page.tsx
  components/
    generator/
    ui/
  data/sample.ts
  lib/
    ai.ts
    mock.ts
    markdown.ts
    prompts.ts
  types/proposal.ts
```

## ロードマップ

- DOCX/スライド出力
- 日本語特化の提案書モード
- HubSpot、Notion、Google Sheets連携
- チーム用プロンプトライブラリ
- 提案書品質の評価データセット
- 多言語出力

## コントリビュート

`CONTRIBUTING.md`を参照してください。業界テンプレート、プロンプト改善、エクスポート機能、ローカルLLM例の追加を歓迎します。

## Xでシェアする文

```txt
AI営業・AX支援向けのOSS「AI Proposal Kit」を作りました。
見込み顧客情報から、提案書、KPI、商談スクリプト、DM/メール文を自動生成できます。
APIキーなしでもモックで動きます。

GitHub: https://github.com/kougabit/ai-proposal-kit
```

## License

MIT
