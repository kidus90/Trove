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
  end

  context "associations" do
    it "belongs to an owner (User)" do
      user = create(:user)
      book.owner = user
      expect(book.owner).to eq(user)
    end
  end

  context "enums" do
    it "has a valid status" do
      book.status = :available
      expect(book.status).to eq("available")
    end

    it "can be marked as sold" do
      book.status = :sold
      expect(book.status).to eq("sold")
    end
  end
end