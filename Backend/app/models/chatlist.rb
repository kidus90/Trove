class Chatlist < ApplicationRecord
  belongs_to :swap_agreement
  belongs_to :user1, class_name: 'User'
  belongs_to :user2, class_name: 'User'
  belongs_to :last_message, class_name: 'Message', optional: true

  validates :swap_agreement, :user1, :user2, presence: true
end
