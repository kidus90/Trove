class SwapAgreement < ApplicationRecord
  belongs_to :book1, class_name: "Book"
  belongs_to :book2, class_name: "Book"
  belongs_to :user1,  class_name: "User"
  belongs_to :user2,  class_name: "User"

  enum :status, { pending: "pending", active: "active", closed: "closed" }

  validates :book1, :book2, :user1, :user2, :status, :created_time, presence: true
  validates :closed_time, presence: true, if: -> { status == "closed" }
  validate :books_must_be_different
  validate :users_must_be_different

  private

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
