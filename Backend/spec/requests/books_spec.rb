require "rails_helper"

RSpec.describe "Books", type: :request do
  let(:owner) { create(:user) }
  let(:reader) { create(:user) }
  let!(:book) { create(:book, title: "RSpec Guide", author: "Heaven", owner: owner) }

  describe "GET /books" do
    it "lists books" do
      get "/books"
      expect(response).to have_http_status(:ok)
      expect(json.map { |b| b["id"] }).to include(book.id)
    end

    it "hides the current user's own books" do
      get "/books", headers: auth_headers_for(owner)
      expect(json.map { |b| b["id"] }).not_to include(book.id)
    end

    it "filters by title or author" do
      create(:book, title: "Something Else", author: "Someone")
      get "/books", params: { q: "rspec" }
      expect(json.map { |b| b["title"] }).to eq([ "RSpec Guide" ])
    end
  end

  describe "GET /books/:id" do
    it "shows the book" do
      get "/books/#{book.id}"
      expect(response).to have_http_status(:ok)
      expect(json["author"]).to eq("Heaven")
    end
  end

  describe "POST /books" do
    it "creates a book for the current user" do
      expect {
        post "/books", params: { book: { title: "New Book", author: "Test Author", year: 2020, genre: "fiction", condition: "used", price: 10 } },
                       headers: auth_headers_for(reader)
      }.to change(reader.books, :count).by(1)

      expect(response).to have_http_status(:created)
    end

    it "requires authentication" do
      post "/books", params: { book: { title: "New Book", author: "Test Author" } }
      expect(response).to have_http_status(:unauthorized)
    end
  end

  describe "GET /my_books" do
    it "returns only the current user's books" do
      create(:book, owner: reader)
      get "/my_books", headers: auth_headers_for(owner)
      expect(json.map { |b| b["id"] }).to eq([ book.id ])
    end
  end
end
