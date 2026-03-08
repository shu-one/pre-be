# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 0) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"
  enable_extension "pgcrypto"

  create_table "account_logins", primary_key: "account_id", id: :uuid, default: nil, force: :cascade do |t|
    t.timestamptz "created_at", default: -> { "CURRENT_TIMESTAMP" }
    t.string "email", limit: 255, null: false
    t.timestamptz "last_login_at"
    t.string "password_digest", limit: 255, null: false
    t.timestamptz "updated_at", default: -> { "CURRENT_TIMESTAMP" }
    t.index ["email"], name: "idx_account_logins_email"
    t.unique_constraint ["email"], name: "account_logins_email_key"
  end

  create_table "accounts", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.timestamptz "created_at", default: -> { "CURRENT_TIMESTAMP" }
    t.timestamptz "updated_at", default: -> { "CURRENT_TIMESTAMP" }
    t.string "username", limit: 255, null: false
    t.index ["username"], name: "idx_accounts_username"
    t.unique_constraint ["username"], name: "accounts_username_key"
  end

  create_table "flyway_schema_history", primary_key: "installed_rank", id: :integer, default: nil, force: :cascade do |t|
    t.integer "checksum"
    t.string "description", limit: 200, null: false
    t.integer "execution_time", null: false
    t.string "installed_by", limit: 100, null: false
    t.datetime "installed_on", precision: nil, default: -> { "now()" }, null: false
    t.string "script", limit: 1000, null: false
    t.boolean "success", null: false
    t.string "type", limit: 20, null: false
    t.string "version", limit: 50
    t.index ["success"], name: "flyway_schema_history_s_idx"
  end

  create_table "goals", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "account_id", null: false
    t.timestamptz "created_at", default: -> { "CURRENT_TIMESTAMP" }
    t.timestamptz "deleted_at"
    t.string "description", limit: 2048, null: false
    t.integer "goal_no", null: false
    t.string "status", limit: 32, null: false
    t.string "title", limit: 255, null: false
    t.timestamptz "updated_at", default: -> { "CURRENT_TIMESTAMP" }
    t.index ["account_id", "created_at"], name: "idx_goals_account_id_created_at"
    t.index ["account_id", "status", "created_at"], name: "idx_goals_account_id_status_created_at"
    t.unique_constraint ["account_id", "goal_no"], name: "goals_account_id_goal_no_key"
  end

  create_table "milestones", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.timestamptz "created_at", default: -> { "CURRENT_TIMESTAMP" }
    t.timestamptz "deleted_at"
    t.string "description", limit: 8192, null: false
    t.uuid "goals_id", null: false
    t.integer "milestone_no", null: false
    t.string "status", limit: 32, null: false
    t.string "title", limit: 255, null: false
    t.timestamptz "updated_at", default: -> { "CURRENT_TIMESTAMP" }
    t.index ["goals_id", "created_at"], name: "idx_milestones_goals_id_created_at"
    t.index ["goals_id", "status", "created_at"], name: "idx_milestones_goals_id_status_created_at"
    t.unique_constraint ["goals_id", "milestone_no"], name: "milestones_goals_id_milestone_no_key"
  end

  add_foreign_key "account_logins", "accounts", name: "account_logins_account_id_fkey", on_delete: :cascade
  add_foreign_key "goals", "accounts", name: "goals_account_id_fkey", on_delete: :cascade
  add_foreign_key "milestones", "goals", column: "goals_id", name: "milestones_goals_id_fkey", on_delete: :cascade
end
