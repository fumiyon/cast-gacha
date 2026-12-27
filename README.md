# オシヒメ(旧キャストガチャ・NIGHT MUSE)

全国のキャストを引いて集める推し探しガチャ。公開前の作業は docs/RELEASE.md を参照。公開ページ(ガチャ・図鑑・掲載申請)と、運営専用の審査ページで構成されています。

- 公開ページ: `/`(誰でも・登録なしで遊べる)
- 運営ページ: `/admin`(Googleログイン+運営登録した人だけ)

ビルド不要の静的サイトです。データの保存には Firebase(Firestore・Storage・Authentication)、公開には Vercel を使います。

## フォルダ構成

```
public/
  index.html     公開ページ
  admin.html     運営ページ(検索エンジンには出ない設定)
  css/style.css
  js/app.js      画面と演出、Firebase連携
  js/config.js   ★Firebaseの設定と問い合わせ先をここに書く
firestore.rules  ★Firestoreのセキュリティルール
storage.rules    ★Storageのセキュリティルール
vercel.json
```

## 公開までの手順

### 1. Firebaseプロジェクトを作る

1. https://console.firebase.google.com/ で新しいプロジェクトを作成(例: `cast-gacha`)
2. 「ウェブアプリを追加」して、表示される `firebaseConfig` の値を `public/js/config.js` に貼り付け
3. `config.js` の `contact` に、掲載停止・問い合わせ用の連絡先を入れる

### 2. 各機能を有効にする

- **Authentication** → ログイン方法で「**匿名**」と「**Google**」を有効化
  - 匿名: 一般の人が掲載申請するときに使います(アカウント作成は不要)
  - Google: 運営ログイン用
- **Firestore Database** → 作成(本番モード、リージョンは `asia-northeast1` 推奨)
- **Storage** → 作成(同じリージョン)

### 3. セキュリティルールを貼る

- Firestore → ルール に `firestore.rules` の中身を貼って公開
- Storage → ルール に `storage.rules` の中身を貼って公開

### 4. Vercelで公開する

1. このフォルダをGitHubのリポジトリにアップロード
2. Vercelで「New Project」→ そのリポジトリを選んで Deploy(設定はそのままでOK)
3. 独自ドメインを使う場合は Vercel の Domains で追加
4. Firebase → Authentication → 設定 → **承認済みドメイン** に、Vercelのドメイン(`xxxx.vercel.app` と独自ドメイン)を追加

### 5. 運営アカウントを登録する

1. `https://(公開URL)/admin` を開いて「Googleでログイン」
2. 「運営として登録されていません」と表示され、ドキュメントIDが出るのでコピー
3. Firestore → `admins` コレクションを作り、そのIDでドキュメントを追加(中身は空でOK)
4. 再読み込みすると審査画面が開きます

運営を増やすときも同じ手順で、その人のIDを `admins` に追加します。

## 運用

- 申請は「審査待ち」に届きます。レア度を選んで「承認」すると、すぐ公開ページに登場します
- 「掲載停止」でガチャから外れ、写真も削除されます
- 承認済みキャストが0人の間は、公開ページには架空のサンプルキャストが表示されます

## 公開前に確認したいこと

- 掲載するキャスト本人(および店名・お店の宣材写真を使う場合はお店)の同意
- 風営法の広告規制(売上・順位を連想させる表記を避ける)を含めた、専門家による確認
- 利用規約・プライバシーポリシーのページ
- いたずら申請が増えたら、Firebase App Check(reCAPTCHA)の導入を検討
