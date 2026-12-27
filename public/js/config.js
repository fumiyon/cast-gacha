// ここにFirebaseの設定を貼り付けます(Firebaseコンソール > プロジェクトの設定 > マイアプリ > SDKの設定と構成)
// apiKey などは公開されても問題ない値です。データの守りは firestore.rules / storage.rules で行います。
export default {
  firebase: {
    apiKey: "AIzaSyBEQTULWQhymjNLFEF32ZOCnsfB_IXR_OY",
    authDomain: "cast-gacha.firebaseapp.com",
    projectId: "cast-gacha",
    storageBucket: "cast-gacha.firebasestorage.app",
    messagingSenderId: "85295824124",
    appId: "1:85295824124:web:538721a6b9005e02f86b79"
  },
  // 掲載停止・お問い合わせの連絡先(空欄なら非表示)
  contact: "",
  // 地方ごとに、この人数がそろうまでガチャの地方ボタンは「準備中」になる(全国からはいつでも引ける)
  minRegionCasts: 10,
  // 1日の無料回数(初日と2日目以降)。日本時間の0時にもどる
  dailyFirst: 30,
  daily: 10
};
