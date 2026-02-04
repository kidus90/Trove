class ChatlistsController < ApplicationController
  before_action :authenticate_user!

  # GET /chatlists?user_id=123
  def index
    user = current_user
    chatlists = Chatlist.includes(:user1, :user2, :last_message)
                        .where('user1_id = ? OR user2_id = ?', user.id, user.id)

    result = chatlists.map do |c|
      other = c.user1_id == user.id ? c.user2 : c.user1
      last_msg = c.last_message
      unread_count = Message.where(swap_id: c.swap_agreement_id, receiver_id: user.id, is_read: false).count

      {
        swap_agreement_id: c.swap_agreement_id,
        user1: basic_user_json(c.user1),
        user2: basic_user_json(c.user2),
        other_user: basic_user_json(other),
        last_message: last_msg ? { id: last_msg.id, content: last_msg.content, sender_id: last_msg.sender_id, receiver_id: last_msg.receiver_id, created_at: last_msg.created_at } : nil,
        unread_count: unread_count
      }
    end

    render json: result
  end

  # PATCH /chatlists/:id/mark_read
  def mark_read
    chat = Chatlist.find_by(id: params[:id])
    return render json: { error: 'Not found' }, status: :not_found unless chat

    unless [chat.user1_id, chat.user2_id].include?(current_user.id)
      return render json: { error: 'Unauthorized' }, status: :unauthorized
    end

    chat.update(is_read: true)
    render json: { success: true }
  end

  private

  def basic_user_json(u)
    return nil unless u
    { id: u.id, name: u.name || u.username, profile_pic: u.profile_pic }
  end
end
