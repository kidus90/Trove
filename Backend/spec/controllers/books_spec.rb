# spec/requests/books_spec.rb
require 'rails_helper'

RSpec.describe "Books", type: :request do
  let!(:book) { create(:book, title: "RSpec Guide", author: "Heaven") }

  describe "GET /books" do
    it "returns a successful response" do
      get books_path
      expect(response).to have_http_status(:ok)
    end
  end

  describe "GET /books/:id" do
    it "shows the book" do
      get book_path(book)
      expect(response).to have_http_status(:ok)
      expect(response.body).to include(book.author)
    end
  end

  describe "POST /books" do
    it "creates a new book" do
      expect {
        post books_path, params: { book: { title: "New Book", author: "Test Author" } }
      }.to change(Book, :count).by(1)

      expect(response).to redirect_to(Book.last)
    end
  end

  describe "PATCH /books/:id" do
    it "updates the book" do
      patch book_path(book), params: { book: { title: "Updated Title" } }
      expect(book.reload.title).to eq("Updated Title")
      expect(response).to redirect_to(book)
    end
  end

  describe "DELETE /books/:id" do
    it "deletes the book" do
      expect {
        delete book_path(book)
      }.to change(Book, :count).by(-1)

      expect(response).to redirect_to(books_path)
    end
  end
end
