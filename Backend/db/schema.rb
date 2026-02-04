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

ActiveRecord::Schema[8.0].define(version: 2026_02_04_160000) do
  create_table "books", force: :cascade do |t|
    t.integer "owner_id", null: false
    t.string "title"
    t.string "author"
    t.integer "year"
    t.integer "genre"
    t.string "edition"
    t.integer "condition"
    t.text "description"
    t.string "image_url"
    t.string "condition_image"
    t.integer "price"
    t.string "status"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["owner_id"], name: "index_books_on_owner_id"
  end

  create_table "chatlists", force: :cascade do |t|
    t.integer "swap_agreement_id", null: false
    t.integer "user1_id", null: false
    t.integer "user2_id", null: false
    t.integer "last_message_id"
    t.boolean "is_read", default: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["last_message_id"], name: "index_chatlists_on_last_message_id"
    t.index ["swap_agreement_id"], name: "index_chatlists_on_swap_agreement_id", unique: true
    t.index ["user1_id", "user2_id"], name: "index_chatlists_on_user1_id_and_user2_id"
  end

  create_table "messages", force: :cascade do |t|
    t.integer "sender_id", null: false
    t.integer "receiver_id", null: false
    t.integer "swap_id", null: false
    t.text "content"
    t.boolean "is_read", default: false
    t.datetime "created"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["receiver_id"], name: "index_messages_on_receiver_id"
    t.index ["sender_id"], name: "index_messages_on_sender_id"
    t.index ["swap_id"], name: "index_messages_on_swap_id"
  end

  create_table "saved_books", force: :cascade do |t|
    t.integer "user_id", null: false
    t.integer "book_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["book_id"], name: "index_saved_books_on_book_id"
    t.index ["user_id"], name: "index_saved_books_on_user_id"
  end

  create_table "settings", force: :cascade do |t|
    t.integer "user_id", null: false
    t.boolean "newsletter", default: true, null: false
    t.boolean "notifications", default: true, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_settings_on_user_id"
  end

  create_table "swap_actions", force: :cascade do |t|
    t.integer "user_id", null: false
    t.integer "book_id", null: false
    t.integer "action_type"
    t.datetime "created_time"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["book_id"], name: "index_swap_actions_on_book_id"
    t.index ["user_id"], name: "index_swap_actions_on_user_id"
  end

  create_table "swap_agreements", force: :cascade do |t|
    t.integer "book1_id", null: false
    t.integer "book2_id", null: false
    t.integer "user1_id", null: false
    t.integer "user2_id", null: false
    t.string "status"
    t.datetime "created_time", null: false
    t.datetime "closed_time"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.boolean "user1_acceptance"
    t.boolean "user2_acceptance"
    t.text "review"
    t.boolean "user1_closing_done", default: false
    t.boolean "user2_closing_done", default: false
    t.index ["book1_id"], name: "index_swap_agreements_on_book1_id"
    t.index ["book2_id"], name: "index_swap_agreements_on_book2_id"
    t.index ["user1_id"], name: "index_swap_agreements_on_user1_id"
    t.index ["user2_id"], name: "index_swap_agreements_on_user2_id"
  end

  create_table "transactions", force: :cascade do |t|
    t.integer "user_id", null: false
    t.decimal "amount", null: false
    t.integer "transaction_type"
    t.string "status"
    t.datetime "created"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_transactions_on_user_id"
  end

  create_table "users", force: :cascade do |t|
    t.string "username", null: false
    t.string "email", null: false
    t.string "password_digest", null: false
    t.string "profile_pic"
    t.integer "points", default: 0
    t.decimal "rating", precision: 3, scale: 2, default: "5.0"
    t.integer "swaps_count", default: 0
    t.integer "active_holding_count", default: 0
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "name"
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "books", "users", column: "owner_id"
  add_foreign_key "chatlists", "messages", column: "last_message_id"
  add_foreign_key "chatlists", "swap_agreements"
  add_foreign_key "chatlists", "users", column: "user1_id"
  add_foreign_key "chatlists", "users", column: "user2_id"
  add_foreign_key "messages", "swap_agreements", column: "swap_id"
  add_foreign_key "messages", "users", column: "receiver_id"
  add_foreign_key "messages", "users", column: "sender_id"
  add_foreign_key "saved_books", "books"
  add_foreign_key "saved_books", "users"
  add_foreign_key "settings", "users"
  add_foreign_key "swap_actions", "books"
  add_foreign_key "swap_actions", "users"
  add_foreign_key "swap_agreements", "books", column: "book1_id"
  add_foreign_key "swap_agreements", "books", column: "book2_id"
  add_foreign_key "swap_agreements", "users", column: "user1_id"
  add_foreign_key "swap_agreements", "users", column: "user2_id"
  add_foreign_key "transactions", "users"
end
