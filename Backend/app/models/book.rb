class Book < ApplicationRecord
  belongs_to :owner, class_name: "User"
  has_many :saved_books, dependent: :destroy
  has_many :saved_by_users, through: :saved_books, source: :user


  # Validations
  validates :title, :author, :year, :genre, presence: true
  validates :year, numericality: { only_integer: true }
  validates :condition, inclusion: { in: ["New", "Used", "Fair", "Poor"] }

  # Custom Methods
  def summary
    "#{title} by #{author} (#{year}) - #{genre}"
  end
end
