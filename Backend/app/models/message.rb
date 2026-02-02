class Message < ApplicationRecord
  belongs_to :sender, class_name: "User"
  belongs_to :receiver, class_name: "User"
  belongs_to :swap, class_name: "SwapAgreement"

 validates :content, presence: true
end
