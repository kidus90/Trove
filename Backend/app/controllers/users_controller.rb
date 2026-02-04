class UsersController < ApplicationController
  before_action :authenticate_user!, only: [:me, :my_swaps, :saved_books]

  def create
    user_params_with_username = user_params.merge(username: user_params[:email])
    user = User.new(user_params_with_username)
    if user.save
      render json: { user: user.as_json(except: [:password_digest]), message: "User created successfully" }, status: :created
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def me
    user_json = current_user.as_json(
      only: [:id, :name, :email, :rating, :points],
      methods: [:saved_books_count, :active_swap_agreements_count, :completed_swaps_count, :recent_transactions]
    )
    user_json['settings'] = current_user.setting.as_json(only: [:newsletter, :notifications]) if current_user.setting
    render json: user_json
  end

  def my_swaps
    swaps = current_user.initiated_swap_agreements
                         .or(current_user.received_swap_agreements)
                         .includes(:book1, :book2, :user1, :user2)

    render json: swaps.as_json(
      include: {
        book1: { only: [:id, :title, :author, :condition, :image_url, :owner_id] },
        book2: { only: [:id, :title, :author, :condition, :image_url, :owner_id] },
        user1: { only: [:id, :name] },
        user2: { only: [:id, :name] }
      },
      only: [:id, :status, :created_time, :closed_time, :user1_acceptance, :user2_acceptance]
    )
  end

  def saved_books
    saved_books = current_user.saved_books.includes(:book)
    render json: saved_books.as_json(include: :book)
  end

  def chats
    swaps = current_user.initiated_swap_agreements.where(status: 'active')
                        .or(current_user.received_swap_agreements.where(status: 'active'))
                        .includes(:user1, :user2, :messages)

    chats = swaps.map do |swap|
      other_user = swap.user1 == current_user ? swap.user2 : swap.user1
      last_message = swap.messages.order(created_at: :desc).first
      unread_count = swap.messages.where(receiver: current_user, is_read: false).count

      {
        swap_id: swap.id,
        other_user: { id: other_user.id, name: other_user.name },
        last_message: last_message ? { content: last_message.content, created_at: last_message.created_at } : nil,
        unread_count: unread_count
      }
    end

    render json: chats
  end

  private

  def user_params
    params.require(:user).permit(:name, :email, :password, :password_confirmation)
  end
end