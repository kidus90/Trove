class CreateSwapActions < ActiveRecord::Migration[8.0]
  def change
    create_table :swap_actions do |t|
      t.references :user, null: false, foreign_key: true
      t.references :book, null: false, foreign_key: true
      t.string :action_type
      t.datetime :created_time

      t.timestamps
    end
  end
end
