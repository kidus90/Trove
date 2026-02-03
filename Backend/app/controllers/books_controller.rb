class BooksController < ApplicationController
  before_action :authenticate_user!, only: [:create, :my_books]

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

  def my_books
    books = current_user.books
    render json: books.as_json(include: :owner)
  end

  private

  def book_params
    params.require(:book).permit(:title, :author, :year, :genre, :condition, :price, :description, :image_url)
  end
end