class BooksController < ApplicationController
  def index
    books = Book.all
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

  private

  def book_params
    params.require(:book).permit(:title, :author, :description, :genre, :condition, :status)
  end

  def current_user
    # For now, assume authenticated user, perhaps from session or token
    # This needs implementation based on auth
    User.first # Placeholder
  end
end