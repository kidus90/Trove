class User < ApplicationRecord
  has_secure_password

  # Relationships
  has_many :books, foreign_key: :owner_id, dependent: :destroy
  has_many :saved_books, dependent: :destroy
  has_many :favorites, through: :saved_books, source: :book
  has_many :transactions, dependent: :destroy
  has_one :setting, dependent: :destroy

  # Validations
  validates :name, presence: true
  validates :email, presence: true, uniqueness: { case_sensitive: false }

  validates :username, presence: true, uniqueness: true
  validates :email, presence: true, uniqueness: true,
            format: {
              with: /\A[\w+\-.]+@bitscollege\.edu\.et\z/i,
              message: "must be a valid .edu college email address"
            }
  validates :password, length: { minimum: 6 }, allow_nil: true

  # Logic for points and ratings
  validates :points, numericality: { greater_than_or_equal_to: 0 }
  validates :rating, numericality: { greater_than_or_equal_to: 0, less_than_or_equal_to: 5 }

  # Helper method to get count of saved books
  def saved_books_count
    favorites.count
  end

  # Logic for active shared books currently holding
  def current_active_books
    books.where(status: :available).count
  end

  def full_name
    name
  end
end
