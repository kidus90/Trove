class AddAcceptanceToSwapAgreements < ActiveRecord::Migration[7.1]
  def change
    add_column :swap_agreements, :acceptance, :integer, default: 0
  end
end