class Message < ApplicationRecord
  belongs_to :sender, class_name: "User"
  belongs_to :receiver, class_name: "User"
  belongs_to :swap, class_name: "SwapAgreement"

 validates :content, presence: true

  after_create :update_chatlist_last_message

  private

  def update_chatlist_last_message
    begin
      chat = Chatlist.find_by(swap_agreement_id: swap.id)
      if chat
        # set last_message to this message and mark unread
        chat.update(last_message: self, is_read: false)
      end
    rescue => e
      Rails.logger.error("Failed to update Chatlist for message #{id}: #{e.class} - #{e.message}")
    end
  end
end
