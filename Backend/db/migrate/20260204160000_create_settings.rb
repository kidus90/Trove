class CreateSettings < ActiveRecord::Migration[8.0]
  def change
    create_table :settings do |t|
      t.references :user, null: false, foreign_key: true
      t.boolean :newsletter, default: true, null: false
      t.boolean :notifications, default: true, null: false

      t.timestamps
    end
  end
end
