class CreateUsers < ActiveRecord::Migration[8.0]
  def change
    create_table :users do |t|
      t.string :username, null: false
      t.string :email, null: false
      t.string :password_digest, null: false
      t.string :profile_pic
      
      # Added your custom fields with defaults
      t.integer :points, default: 0
      t.decimal :rating, precision: 3, scale: 2, default: 5.0
      t.integer :swaps_count, default: 0
      t.integer :active_holding_count, default: 0

      t.timestamps
    end
    add_index :users, :email, unique: true
  end
end
