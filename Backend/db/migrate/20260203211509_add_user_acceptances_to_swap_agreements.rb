class AddUserAcceptancesToSwapAgreements < ActiveRecord::Migration[8.0]
  def change
    add_column :swap_agreements, :user1_acceptance, :boolean
    add_column :swap_agreements, :user2_acceptance, :boolean
  end
end
