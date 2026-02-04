class MessagesController < ApplicationController
  before_action :authenticate_user!

  def index
    # Fetch messages for a specific swap
    swap_id = params[:swap_id]
    messages = Message.where(swap_id: swap_id)
                      .includes(:sender, :receiver)
                      .order(created_at: :asc)

    # Mark messages as read where current user is receiver
    Message.where(swap_id: swap_id, receiver: current_user, is_read: false).update_all(is_read: true)

    # Also mark the chatlist as read (frontend uses chatlist.is_read)
    Chatlist.where(swap_agreement_id: swap_id).update_all(is_read: true)

    render json: messages.as_json(
      include: {
        sender: { only: [:id, :name] },
        receiver: { only: [:id, :name] }
      },
      only: [:id, :content, :is_read, :created_at]
    )
  end

  def create
    swap = SwapAgreement.find(params[:swap_id])
    # Ensure user is part of the swap
    unless [swap.user1_id, swap.user2_id].include?(current_user.id)
      return render json: { error: 'Unauthorized' }, status: :unauthorized
    end

    other_user = current_user.id == swap.user1_id ? swap.user2 : swap.user1

    message = Message.new(
      sender: current_user,
      receiver: other_user,
      swap: swap,
      content: params[:content]
    )

    if message.save
      render json: message.as_json(
        include: {
          sender: { only: [:id, :name] },
          receiver: { only: [:id, :name] }
        },
        only: [:id, :content, :is_read, :created_at]
      ), status: :created
    else
      render json: { errors: message.errors.full_messages }, status: :unprocessable_entity
    end
  end
end