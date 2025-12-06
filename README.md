# Kashiwazaki SEO Highlight Marker

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-GPL--2.0--or--later-green.svg)
![WordPress](https://img.shields.io/badge/WordPress-6.0%2B-blue.svg)
![PHP](https://img.shields.io/badge/PHP-7.4%2B-purple.svg)

ブロックエディタのリッチテキストにマーカー機能を追加し、テキストの下半分に蛍光ペン風のハイライトを適用できるようにするWordPressプラグインです。

## 機能

- ブロックエディタ（Gutenberg）でテキストにマーカーハイライトを適用
- テキストの下半分に蛍光ペン風のハイライト効果
- 3色のマーカーカラー（イエロー、グリーン、ピンク）
- フロントエンドとエディタの両方で同じ表示

## インストール

### 手動インストール

1. このリポジトリをダウンロードまたはクローン
2. `wp-content/plugins/` ディレクトリに配置
3. WordPress管理画面の「プラグイン」から有効化

### ビルド（開発者向け）

```bash
npm install
npm run build
```

## 使い方

1. プラグインを有効化
2. ブロックエディタで記事を編集
3. テキストを選択
4. ツールバーのマーカーアイコンをクリック
5. 好みの色を選択

## 動作要件

- WordPress 6.0以上
- PHP 7.4以上

## ライセンス

GPL-2.0-or-later

## 作者

柏崎剛 (Tsuyoshi Kashiwazaki)

- Website: https://www.tsuyoshikashiwazaki.jp
- Profile: https://www.tsuyoshikashiwazaki.jp/profile/

## 更新履歴

### [1.0.0] - 2025-12-06

- 初回リリース
- マーカーハイライト機能を実装
- 3色（イエロー、グリーン、ピンク）のカラーオプション
- ブロックエディタ統合
