class AddDoneFlagsToSwapAgreements < ActiveRecord::Migration[8.0]
  def change
    add_column :swap_agreements, :user1_closing_done, :boolean, default: false
    add_column :swap_agreements, :user2_closing_done, :boolean, default: false
  end
end
