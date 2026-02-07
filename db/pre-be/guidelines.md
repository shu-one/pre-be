# データベース開発ガイドライン (db/pre-be)

本プロジェクトでは、PostgreSQL の管理に Flyway を使用しています。

## 1. マイグレーション SQL の作成

- マイグレーション SQL を作成する際は、`db/pre-be/sql` ディレクトリに SQL ファイルを配置してください。
- ファイル名は `V<バージョン番号>__<マイグレーション名>.sql` の形式で作成してください。
- `バージョン番号` は `YYYYMMDD.<タグ>` 形式で作成してください。
- `タグ` は 0 埋めして 3 桁で作成してください。（ex: `001`、 `002`）

## 2. セットアップと実行

### PostgreSQLの起動
Docker Compose を使用してデータベースコンテナを起動します。
```console
$ docker-compose up -d
```

### DBマイグレーション (Flyway)
`db/pre-be` ディレクトリで Flyway を使用してマイグレーションを実行します。
```console
$ cd db/pre-be
$ mise exec flyway -- flyway migrate
```

### マイグレーション状態確認
```console
$ mise exec flyway -- flyway info
```

## 3. コードスタイル
- **SQL**: 上記の命名規則（`VYYYYMMDD.nnn__name.sql`）を厳守してください。
