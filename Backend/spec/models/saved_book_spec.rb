require 'rails_helper'

RSpec.describe SavedBook, type: :model do
  let(:saved_book) { build(:saved_book) }

  context "validations" do
    it "is valid with valid attributes" do
      expect(saved_book).to be_valid
    end

    it "is invalid without a user" do
      saved_book.user = nil
      expect(saved_book).not_to be_valid
      expect(saved_book.errors[:user]).to include("must exist")
    end

    it "is invalid without a book" do
      saved_book.book = nil
      expect(saved_book).not_to be_valid
      expect(saved_book.errors[:book]).to include("must exist")
    end
  end

  context "associations" do
    it "belongs to a user" do
      user = create(:user)
      saved_book.user = user
      expect(saved_book.user).to eq(user)
    end

    it "belongs to a book" do
      book = create(:book)
      saved_book.book = book
      expect(saved_book.book).to eq(book)
    end
  end

  context "timestamps" do
    it "records created_at when saved" do
      saved_book.save!
      expect(saved_book.created_at).not_to be_nil
    end
  end

  context "database persistence" do
    it "saves to database with valid attributes" do
      expect { saved_book.save }.to change(SavedBook, :count).by(1)
    end

    it "does not save with invalid attributes" do
      saved_book.user = nil
      expect { saved_book.save }.not_to change(SavedBook, :count)
    end
  end

  context "factory" do
    it "builds valid saved_book" do
      expect(build(:saved_book)).to be_valid
    end

    it "creates valid saved_book" do
      expect(create(:saved_book)).to be_persisted
    end
  end

  context "associations details" do
    it "has correct foreign keys" do
      saved_book.save
      expect(saved_book.user_id).not_to be_nil
      expect(saved_book.book_id).not_to be_nil
    end

    it "can access associated records" do
      saved_book.save
      expect(saved_book.user).to be_persisted
      expect(saved_book.book).to be_persisted
    end
  end

  context "uniqueness" do
    it "allows same user to save multiple books" do
      user = create(:user)
      book1 = create(:book)
      book2 = create(:book)
      create(:saved_book, user: user, book: book1)
      expect(build(:saved_book, user: user, book: book2)).to be_valid
    end

    it "allows same book to be saved by multiple users" do
      user1 = create(:user)
      user2 = create(:user)
      book = create(:book)
      create(:saved_book, user: user1, book: book)
      expect(build(:saved_book, user: user2, book: book)).to be_valid
    end
  end
end
