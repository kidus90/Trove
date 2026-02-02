class ChangeConditionToIntegerInBooks < ActiveRecord::Migration[8.0]
  def change
    change_column :books, :condition, :integer
  end
end
