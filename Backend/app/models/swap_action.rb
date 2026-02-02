class SwapAction < ApplicationRecord
  belongs_to :user
  belongs_to :book

  enum :action_type, { like: 0, dislike: 1, saved: 2 }

 validates :user, :book, :action_type, :created_time, presence: true
end
