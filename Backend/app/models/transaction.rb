class Transaction < ApplicationRecord
  belongs_to :user

 validates :amount, numericality: { greater_than: 0 }
 validates :transaction_type, :status, presence: true
end
