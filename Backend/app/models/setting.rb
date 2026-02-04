class Setting < ApplicationRecord
  belongs_to :user

  validates :newsletter, inclusion: { in: [true, false] }
  validates :notifications, inclusion: { in: [true, false] }
end
