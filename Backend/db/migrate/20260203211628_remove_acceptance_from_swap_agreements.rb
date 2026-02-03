class RemoveAcceptanceFromSwapAgreements < ActiveRecord::Migration[8.0]
  def change
    remove_column :swap_agreements, :acceptance, :string
  end
end
