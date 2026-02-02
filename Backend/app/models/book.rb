class Book < ApplicationRecord
  belongs_to :owner, class_name: "User"
  has_many :saved_books, dependent: :destroy
  has_many :saved_by_users, through: :saved_books, source: :user

  enum :genre, { fiction: 0, non_fiction: 1, mystery: 2, romance: 3, sci_fi: 4, biography: 5 }
  enum :condition, { brand_new: 0, used: 1, fair: 2, poor: 3 }

  # Validations
  validates :title, :author, :year, :genre, :condition, presence: true
  validates :year, numericality: { only_integer: true }
  validates :price, numericality: { greater_than_or_equal_to: 0 }

  # Custom Methods
  def summary
    "#{title} by #{author} (#{year}) - #{genre.humanize}"
  end
end
