class BooksController < ApplicationController
  before_action :authenticate_user!, only: [:create, :my_books, :swap_action]

  def index
    # For the swap page, don't show the current user's own books or books that are already swapped.
    swapped_book_ids = SwapAgreement.where(status: ['active', 'closed'])
                                   .pluck(:book1_id, :book2_id)
                                   .flatten
                                   .uniq
    books = if respond_to?(:current_user) && current_user.present?
              Book.where.not(owner_id: current_user.id).where.not(id: swapped_book_ids)
            else
              Book.where.not(id: swapped_book_ids)
            end
    render json: books.as_json(include: :owner)
  end

  def show
    book = Book.find(params[:id])
    render json: book.as_json(include: :owner)
  end

  def create
    book = current_user.books.build(book_params)
    if book.save
      render json: book, status: :created
    else
      render json: { errors: book.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def my_books
    # Get books that are not part of any active or closed swap agreements
    swapped_book_ids = SwapAgreement.where(status: ['active', 'closed'])
                                   .pluck(:book1_id, :book2_id)
                                   .flatten
                                   .uniq
    books = current_user.books.where.not(id: swapped_book_ids)
    render json: books.as_json(include: :owner)
  end

  def swap_action
    book = Book.find(params[:book_id])
    action_type = params[:action_type]

    # Validate action_type
    action_type_value = SwapAction.action_types[action_type.to_sym]
    if action_type_value.nil?
      render json: { error: 'Invalid action_type' }, status: :bad_request
      return
    end

    # Create swap action record
    swap_action = current_user.swap_actions.create!(
      book: book,
      action_type: action_type_value,
      created_time: Time.current
    )

    # If action is 'saved', also create saved_book record
    if action_type == 'saved'
      current_user.saved_books.find_or_create_by!(book: book)
    end

    # If a mutual like occurred, the model will have attached the
    # created swap agreement to this instance.
    match = swap_action.matched_swap_agreement

    render json: {
      success: true,
      swap_action: swap_action,
      match_found: match.present?,
      swap_agreement: match&.as_json(include: [:user1, :user2, :book1, :book2])
    }, status: :created
  rescue ActiveRecord::RecordInvalid => e
    render json: { errors: e.record.errors.full_messages }, status: :unprocessable_entity
  end

  def update
    book = Book.find(params[:id]) 
    if book.update(book_params)
      render json: book, status: :ok 
    else 
      render json: { errors: book.errors.full_messages }, status: :unprocessable_entity 
    end 
  end

private

  def book_params
    params.require(:book).permit(:title, :author, :year, :genre, :condition, :price, :description, :image_url)
  end

end