# 草物語（KusaMate）

パソコンでの普段のクリックが、そのままリールの回転になる、デスクトップ常駐のミニスロットです。
もこ・カッパ・くるりの3匹と、くさを稼いで取り立てに耐えましょう。

![画面](screenshot.png)

**お金は一切賭けません。** ゲーム内の「くさ」は架空のもので、換金できません。

## 遊び方（Windows 64bit）

1. [Releases](../../releases) から `KusaMate-vX.XX-win-x64.zip` をダウンロードして展開
2. `KusaMate` フォルダの `KusaMate.exe` を起動
3. いつもどおりクリックするだけ。10クリックで1回転します

個人が作った署名のないアプリなので、初回に「WindowsによってPCが保護されました」と出ることがあります。
配布元がこのページであることを確かめたうえで、「詳細情報」→「実行」で起動できます。

### クリックの数え方について

ほかのアプリの上でのクリックも数えるため、マウスのクリックを検知します。
記録するのは**回数だけ**です。どこを押したか、何のアプリか、キー入力は記録せず、外部への送信もしません。
検知のソースは [app/ClickCount.cs](app/ClickCount.cs) です。
セーブは `%APPDATA%\KusaMate\progress.json` にあります。

## ソースから動かす

Windows用です。先に [Node.js](https://nodejs.org/) を入れてください。

1. このページの「Code」→「Download ZIP」でソースをダウンロードして展開（または `git clone`）
2. 展開したフォルダ（`README.md` のある場所）でターミナルを開いて、次を実行

```
npx electron@45.8.2 app
```

初回だけ、Electron のダウンロードに少し時間がかかります。
セーブは Releases のZIP版と共通です。同時には起動できないので、ZIP版が動いていたら先に終了してください。

Releases のZIPで流れる曲は再配布できないため、このソースには入っていません。
代わりに、再配布できる曲（`app/sound/free_*.mp3`）が流れます。

## クレジット

- 音楽（ソース・通常時）：[Farm Music](https://opengameart.org/content/farm-music) by migfus20（OGA-BY 4.0、音量を上げて160kbpsに変換）
- 音楽（ソース・豊穣ラッシュ）：[JRPG Epic Rock Battle Theme #1](https://opengameart.org/content/jrpg-epic-rock-battle-theme-1) by HydroGene（CC0）
- 音楽（ソース・AT）：'Born Of The Sky' by Scott Buckley - released under [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/). www.scottbuckley.com.au （160kbpsに変換）
- 音楽（ZIP）：[OpenTracks（旧DOVA-SYNDROME）](https://opentracks.com/)
  - 「Garden Farm」まんぼう二等兵 ／ 「Endless Story」Yosame Yu
  - 「ノルカソルカ」Losstime Life（作曲：龍崎一　作詞：白井舞）
- 効果音：[効果音ラボ](https://soundeffect-lab.info/)、一部は自作
- 声：VOICEVOX:ずんだもん ／ VOICEVOX:四国めたん ／ VOICEVOX:白上虎太郎
- フォント：Zen Maru Gothic（SIL Open Font License 1.1）
- 絵：画像生成AIを使用
- 開発：Claude Code を使用

利用条件は [LICENSE](LICENSE) と、ZIPの中の `利用条件.txt` を見てください。
