class SwapAgreement < ApplicationRecord
  belongs_to :book1, class_name: "Book"
  belongs_to :book2, class_name: "Book"
  belongs_to :user1,  class_name: "User"
  belongs_to :user2,  class_name: "User"

 validates :book1, :book2, :user1, :user2, :status, :created_time, presence: true
end
