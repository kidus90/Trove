class CreateBooks < ActiveRecord::Migration[8.0]
  def change
    create_table :books do |t|
      t.references :owner, null: false, foreign_key: { rato_table: :users }
      t.string :title
      t.string :author
      t.integer :year
      t.integer :genre
      t.string :edition
      t.string :condition
      t.text :description
      t.string :image_url
      t.string :condition_image
      t.integer :price
      t.string :status

      t.timestamps
    end
  end
end
