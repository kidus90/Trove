class SwapAgreement < ApplicationRecord
  belongs_to :book1, class_name: "Book"
  belongs_to :book2, class_name: "Book"
  belongs_to :user1,  class_name: "User"
  belongs_to :user2,  class_name: "User"

  enum :status, { pending: "pending", active: "active", closed: "closed" }

  validates :book1, :book2, :user1, :user2, :status, :created_time, presence: true
  validates :user1_acceptance, :user2_acceptance, inclusion: { in: [true, false] }
  validates :closed_time, presence: true, if: -> { status == "closed" }
  validate :books_must_be_different
  validate :users_must_be_different

  before_update :deduct_points_if_both_accepted

  private

  def deduct_points_if_both_accepted
    if (user1_acceptance_changed? || user2_acceptance_changed?) && user1_acceptance && user2_acceptance
      if user1.points >= 5 && user2.points >= 5
        user1.update(points: user1.points - 5)
        user2.update(points: user2.points - 5)
      else
        errors.add(:base, "One or both users do not have enough points (5 required)")
        throw(:abort)
      end
    end
  end

  def activate_if_both_accepted
    if (user1_acceptance_changed? || user2_acceptance_changed?) && user1_acceptance && user2_acceptance
      update_column(:status, 'active')
    end
  end

  def books_must_be_different
    if book1 == book2
      errors.add(:book2, "must be different from book1")
    end
  end

  def users_must_be_different
    if user1 == user2
      errors.add(:user2, "must be different from user1")
    end
  end
end
