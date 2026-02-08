# Web アプリケーション開発ガイドライン (apps/web)

このディレクトリは Rails を使用した Web アプリケーションです。

## 1. ビルド・設定手順

### 依存関係のインストール
`apps/web` ディレクトリで必要な gem をインストールします。
```console
$ cd apps/web
$ bundle install
```

## 2. テスト情報

### テストの実行方法
Railsアプリのテストは以下のコマンドで実行します。

```console
$ cd apps/web
$ bundle exec rails test
```

特定のテストファイルのみを実行する場合：
```console
$ bundle exec rails test test/sample_test.rb
```

### 新規テストの追加ガイドライン
1. `apps/web/test` ディレクトリ内の適切なサブディレクトリ（`models`, `controllers` など）にテストファイルを作成してください。
2. テストファイル名は `*_test.rb` としてください。
3. `ActiveSupport::TestCase` を継承し、`require "test_helper"` を含めてください。

**テスト例 (`apps/web/test/sample_test.rb`):**
```ruby
require "test_helper"

class SampleTest < ActiveSupport::TestCase
  test "真理の確認" do
    assert true
  end
end
```

## 3. データベース・スキーマの更新

ActiveRecord モデルを使用する際、最新の DB スキーマを `apps/web/db/schema.rb` に反映させる必要があります。
以下のコマンドを実行して、スキーマファイルを更新してください。

```console
$ cd apps/web
$ bundle exec rails db:schema:dump
```

※ 本プロジェクトではマイグレーション管理に Flyway を使用しているため、Rails のマイグレーション（`rails db:migrate`）ではなく、既存の DB からスキーマをダンプする運用としています。

## 4. コードスタイル
- **Ruby/Rails**: 基本的に Rails の標準的な規約に従います。静的解析ツールとして `rubocop` が導入されています（`Gemfile` 参照）。
