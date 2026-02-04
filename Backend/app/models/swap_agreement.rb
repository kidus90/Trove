class SwapAgreement < ApplicationRecord
  belongs_to :book1, class_name: "Book"
  belongs_to :book2, class_name: "Book"
  belongs_to :user1,  class_name: "User"
  belongs_to :user2,  class_name: "User"

  enum :status, { pending: "pending", active: "active", closed: "closed", completed: "completed" }

  validates :book1, :book2, :user1, :user2, :status, :created_time, presence: true
  validates :user1_acceptance, :user2_acceptance, inclusion: { in: [true, false] }, unless: -> { status == "pending" }
  validates :closed_time, presence: true, if: -> { status == "closed" }
  validate :books_must_be_different
  validate :users_must_be_different

  before_update :deduct_points_if_both_accepted
  after_update :activate_if_both_accepted

  private

  def deduct_points_if_both_accepted
    if (will_save_change_to_user1_acceptance? || will_save_change_to_user2_acceptance?) && user1_acceptance && user2_acceptance
      deduction_amount = 5
      if user1.points >= deduction_amount && user2.points >= deduction_amount
        begin
          self.class.transaction do
            # Deduct points atomically
            user1.update!(points: user1.points - deduction_amount)
            user2.update!(points: user2.points - deduction_amount)

              # Create transaction records describing the deduction reason
              reason_for_user1 = "#{book1&.title || "Book ##{book1_id}"}"
              reason_for_user2 = "#{book2&.title || "Book ##{book2_id}"}"

            Transaction.create!(user: user1, amount: -deduction_amount, transaction_type: :transfer, status: reason_for_user1, created: Time.current)
            Transaction.create!(user: user2, amount: -deduction_amount, transaction_type: :transfer, status: reason_for_user2, created: Time.current)
          end
        rescue => e
          errors.add(:base, "Failed to deduct points or create transactions: #{e.message}")
          throw(:abort)
        end
      else
        errors.add(:base, "One or both users do not have enough points (#{deduction_amount} required)")
        throw(:abort)
      end
    end
  end

  def activate_if_both_accepted
    if (saved_change_to_user1_acceptance? || saved_change_to_user2_acceptance?) && user1_acceptance && user2_acceptance
      # Rails.logger.info("SwapAgreement #{id} activation path entered: both users accepted")
      begin
        self.class.transaction do
          update_column(:status, 'active')

          # Create initial messages for both users (use bang to surface errors)
          msg1 = Message.create!(sender: user1, receiver: user2, swap: self, content: 'Hi', created: Time.current)
          msg2 = Message.create!(sender: user2, receiver: user1, swap: self, content: 'Hi', created: Time.current)

          # Create chatlist for this swap agreement unless it already exists
          unless Chatlist.exists?(swap_agreement_id: id)
            Chatlist.create!(
              swap_agreement: self,
              user1: user1,
              user2: user2,
              last_message: msg2,
              is_read: false
            )
          end
        end
      rescue => e
        Rails.logger.error("Failed to create chatlist for swap_agreement #{id}: #{e.class} - #{e.message}")
      end
    end
  end

  def books_must_be_different
    if book1 == book2
      errors.add(:book2, "must be different from book1")
    end
  end

  def users_must_be_different
    if user1 == user2
      errors.add(:user2, "must be different from user1")
    end
  end
end
