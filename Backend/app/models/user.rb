class User < ApplicationRecord
  has_secure_password

  # Relationships
  has_many :books, foreign_key: :owner_id, dependent: :destroy
  has_many :saved_books, dependent: :destroy
  has_many :favorites, through: :saved_books, source: :book
  has_many :swap_actions, dependent: :destroy
  has_many :transactions, dependent: :destroy
  has_one :setting, dependent: :destroy
  has_many :initiated_swap_agreements, class_name: "SwapAgreement", foreign_key: :user1_id, dependent: :destroy
  has_many :received_swap_agreements, class_name: "SwapAgreement", foreign_key: :user2_id, dependent: :destroy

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
    saved_books.count
  end

  # Logic for active shared books currently holding
  def active_swap_agreements_count
    initiated_swap_agreements.where(status: :active).count + received_swap_agreements.where(status: :active).count
  end

  # Logic for completed swaps
  def completed_swaps_count
    initiated_swap_agreements.where(status: :closed).count + received_swap_agreements.where(status: :closed).count
  end

  def full_name
    name
  end

  # Return recent transactions for API usage
  def recent_transactions(limit = 10)
    transactions.order(created: :desc).limit(limit).map do |t|
      {
        id: t.id,
        amount: t.amount.to_f,
        transaction_type: t.transaction_type,
        status: t.status,
        created: (t.created || t.created_at)
      }
    end
  end
end
