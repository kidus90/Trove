class ChangeActionTypeToIntegerInSwapActions < ActiveRecord::Migration[8.0]
  def change
    change_column :swap_actions, :action_type, :integer
  end
end
