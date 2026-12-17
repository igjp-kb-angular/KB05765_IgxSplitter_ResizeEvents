# [Ignite UI for Angular 11.1 新機能] igxSplitter にリサイズ関連イベント(resizeStart/resizing/resizeEnd) の追加

IgxSplitter のペインをリサイズしたときのイベントを、ブラウザーのコンソールに出力するサンプルです。
IgxSplitter には、リサイズの開始時に `resizeStart`、リサイズ中に `resizing`、リサイズの完了時に `resizeEnd` の各イベントが発生します。
このサンプルでは、それぞれのイベントのハンドラーで、メッセージをコンソールに出力しています。

詳しい解説は、KB 記事「[[Ignite UI for Angular 11.1 新機能] igxSplitter にリサイズ関連イベント(resizeStart/resizing/resizeEnd) の追加](https://kb.jp.infragistics.com/?p=5765)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-splitter` の `resizeStart`、`resizing`、`resizeEnd` にハンドラーを指定し、2 つの `igx-splitter-pane` を配置しています。
- [src/app/home/home.ts](src/app/home/home.ts): 各ハンドラーで、`console.log` を使ってメッセージを出力しています。
- [src/app/home/home.scss](src/app/home/home.scss): `splitter-theme` で、スプリッターバーの配色を変更しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。ブラウザーの開発者ツールでコンソールを開き、ペインの境界をドラッグすると、メッセージが出力されます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
