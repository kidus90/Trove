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
end
