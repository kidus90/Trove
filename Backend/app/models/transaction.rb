class Transaction < ApplicationRecord
  belongs_to :user

  enum :transaction_type, { cash: 0, bank: 1, transfer: 2 }

 validates :amount, presence: true, numericality: { greater_than: 0 }
 validates :transaction_type, :status, presence: true
end
