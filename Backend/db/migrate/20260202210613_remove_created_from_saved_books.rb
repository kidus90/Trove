class RemoveCreatedFromSavedBooks < ActiveRecord::Migration[8.0]
  def change
    remove_column :saved_books, :created, :datetime
  end
end
