class CreateChatlists < ActiveRecord::Migration[8.0]
  def change
    create_table :chatlists do |t|
      t.integer :swap_agreement_id, null: false
      t.integer :user1_id, null: false
      t.integer :user2_id, null: false
      t.integer :last_message_id
      t.boolean :is_read, default: false
      t.timestamps
    end

    add_index :chatlists, :swap_agreement_id, unique: true
    add_index :chatlists, [:user1_id, :user2_id]
    add_index :chatlists, :last_message_id

    add_foreign_key :chatlists, :swap_agreements, column: :swap_agreement_id
    add_foreign_key :chatlists, :users, column: :user1_id
    add_foreign_key :chatlists, :users, column: :user2_id
    add_foreign_key :chatlists, :messages, column: :last_message_id
  end
end
