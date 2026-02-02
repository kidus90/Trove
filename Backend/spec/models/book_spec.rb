require 'rails_helper'

RSpec.describe Book, type: :model do
  let(:book) { build(:book) }

  context "validations" do
    it "is valid with valid attributes" do
      expect(book).to be_valid
    end

    it "is invalid without a title" do
      book.title = nil
      expect(book).not_to be_valid
      expect(book.errors[:title]).to include("can't be blank")
    end

    it "is invalid without an author" do
      book.author = nil
      expect(book).not_to be_valid
      expect(book.errors[:author]).to include("can't be blank")
    end

    it "is invalid without a year" do
      book.year = nil
      expect(book).not_to be_valid
      expect(book.errors[:year]).to include("can't be blank")
    end

    it "is invalid without a genre" do
      book.genre = nil
      expect(book).not_to be_valid
      expect(book.errors[:genre]).to include("can't be blank")
    end

    it "is invalid with a non-integer year" do
      book.year = "abcd"
      expect(book).not_to be_valid
      expect(book.errors[:year]).to include("is not a number")
    end

    it "is invalid with a negative price" do
      book.price = -10
      expect(book).not_to be_valid
      expect(book.errors[:price]).to include("must be greater than or equal to 0")
    end

    it "is invalid with invalid condition" do
      expect { book.condition = 99 }.to raise_error(ArgumentError)
    end

    it "is valid with valid conditions" do
      [ 0, 1, 2, 3 ].each do |condition|
        book.condition = condition
        expect(book).to be_valid
      end
    end

    it "is valid with zero price" do
      book.price = 0
      expect(book).to be_valid
    end

    it "is valid with positive price" do
      book.price = 10.99
      expect(book).to be_valid
    end
  end

  context "enums" do
    it "has valid genres" do
      expect(Book.genres).to eq({ "fiction" => 0, "non_fiction" => 1, "mystery" => 2, "romance" => 3, "sci_fi" => 4, "biography" => 5 })
    end

    it "has valid conditions" do
      expect(Book.conditions).to eq({ "brand_new" => 0, "used" => 1, "fair" => 2, "poor" => 3 })
    end

    it "can be fiction" do
      book.genre = :fiction
      expect(book.genre).to eq("fiction")
    end

    it "can be brand_new condition" do
      book.condition = :brand_new
      expect(book.condition).to eq("brand_new")
    end

    it "is invalid with unknown genre" do
      expect { book.genre = :unknown }.to raise_error(ArgumentError)
    end

    it "is invalid with unknown condition" do
      expect { book.condition = :unknown }.to raise_error(ArgumentError)
    end
  end

  context "associations" do
    it "belongs to an owner (User)" do
      user = create(:user)
      book.owner = user
      expect(book.owner).to eq(user)
    end

    it "has many saved_books" do
      book.save!
      saved_book1 = create(:saved_book, book: book)
      saved_book2 = create(:saved_book, book: book)
      expect(book.saved_books).to include(saved_book1, saved_book2)
    end

    it "has many saved_by_users through saved_books" do
      book.save!
      user1 = create(:user)
      user2 = create(:user)
      create(:saved_book, book: book, user: user1)
      create(:saved_book, book: book, user: user2)
      expect(book.saved_by_users).to include(user1, user2)
    end

    it "destroys saved_books when destroyed" do
      book.save!
      create(:saved_book, book: book)
      expect { book.destroy }.to change(SavedBook, :count).by(-1)
    end
  end

  context "custom methods" do
    it "returns correct summary" do
      book = Book.new(title: "Test Book", author: "Test Author", year: 2020, genre: 0)
      expect(book.summary).to eq("Test Book by Test Author (2020) - Fiction")
    end
  end

  context "database persistence" do
    it "saves to database with valid attributes" do
      expect { book.save }.to change(Book, :count).by(1)
    end

    it "does not save with invalid attributes" do
      book.title = nil
      expect { book.save }.not_to change(Book, :count)
    end
  end

  context "factory" do
    it "builds valid book" do
      expect(build(:book)).to be_valid
    end

    it "creates valid book" do
      expect(create(:book)).to be_persisted
    end
  end

  context "attributes" do
    it "has optional edition" do
      book.edition = "Second"
      expect(book.edition).to eq("Second")
    end

    it "has optional description" do
      book.description = "A great book"
      expect(book.description).to eq("A great book")
    end

    it "has optional image_url" do
      book.image_url = "http://example.com/image.jpg"
      expect(book.image_url).to eq("http://example.com/image.jpg")
    end
  end
end
