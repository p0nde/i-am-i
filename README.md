# I am I
**自分を知るって、ちょっと楽しい。**
「わたしの取扱説明書」をテーマにした、20問の自己理解診断アプリです。

## Features
- 20問の質問による自己理解診断
- 5つのオリジナルタイプ
- メインタイプ・サブタイプの判定
- 質問順のランダム表示
- 診断結果をPNG画像として保存
- 特定条件で表示される隠し結果

## Tech Stack
- HTML
- CSS
- TypeScript
- Vite

## Development
```bash
npm install
npm run dev
- Hosting: AWS Lightsail
- OS: Ubuntu 24.04
- Web Server: Nginx
- Domain: https://i-am-i.dev/
- DNS: Cloudflare
- HTTPS: Let's Encrypt
- Certificate management: Certbot
- Redirect: HTTP → HTTPS
- Canonical URL: https://i-am-i.dev/
```

## Production Build
```bash
npm run build
```
ビルド成果物は `dist/` に出力されます。

## Deployment
AWS Lightsail + Nginx での公開を予定しています。

## Note
この診断は娯楽・自己理解を目的としたものであり、医学的・科学的な診断ではありません。