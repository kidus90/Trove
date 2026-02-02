class SwapAction < ApplicationRecord
  belongs_to :user
  belongs_to :book

 validates :user, :book, :action_type, :created_time, presence: true
end
