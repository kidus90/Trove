class CreateMessages < ActiveRecord::Migration[8.0]
  def change
    create_table :messages do |t|
      t.references :sender, null: false, foreign_key: { to_table: :users }
      t.references :receiver, null: false, foreign_key: { to_table: :users }
      t.references :swap, null: false, foreign_key: { to_table: :swap_agreements }
      t.text :content
      t.boolean :is_read, default: false
      t.datetime :created

      t.timestamps
    end
  end
end
