class AddRatingAndReviewToSwapAgreements < ActiveRecord::Migration[8.0]
  def change
    # Rating is stored on the users table; do not add rating to swap_agreements.
    add_column :swap_agreements, :review, :text
  end
end
