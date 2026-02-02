class CreateSwapAgreements < ActiveRecord::Migration[8.0]
  def change
    create_table :swap_agreements do |t|
      t.references :book1, null: false,  foreign_key: { to_table: :books }
      t.references :book2, null: false,  foreign_key: { to_table: :books }
      t.references :user1, null: false,  foreign_key: { to_table: :users }
      t.references :user2, null: false,  foreign_key: { to_table: :users }
      t.string :status
      t.datetime :created_time, null: false
      t.datetime :closed_time

      t.timestamps
    end
  end
end
