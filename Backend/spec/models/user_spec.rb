require 'rails_helper'

RSpec.describe User, type: :model do
  let(:user) { build(:user) }

  context "validations" do
    it "is valid with valid attributes" do
      expect(user).to be_valid
    end

    it "is invalid without a name" do
      user.name = nil
      expect(user).not_to be_valid
      expect(user.errors[:name]).to include("can't be blank")
    end

    it "is invalid without an email" do
      user.email = nil
      expect(user).not_to be_valid
      expect(user.errors[:email]).to include("can't be blank")
    end

    it "is invalid with a duplicate email" do
      create(:user, email: "duplicate@bitscollege.edu")
      duplicate_user = build(:user, email: "duplicate@bitscollege.edu")
      expect(duplicate_user).not_to be_valid
      expect(duplicate_user.errors[:email]).to include("has already been taken")
    end

    it "is invalid without a password" do
      user.password = nil
      expect(user).not_to be_valid
      expect(user.errors[:password]).to include("can't be blank")
    end

    it "is invalid with a short password" do
      user.password = "123"
      expect(user).not_to be_valid
      expect(user.errors[:password]).to include("is too short (minimum is 6 characters)")
    end
  end

  context "associations" do
    it "can have many books" do
      user.save!
      book1 = create(:book, owner: user)
      book2 = create(:book, owner: user)

      expect(user.books).to include(book1, book2)
    end

    it "can have many transactions" do
      user.save!
      tx1 = create(:transaction, user: user)
      tx2 = create(:transaction, user: user)

      expect(user.transactions).to include(tx1, tx2)
    end
  end

  context "custom methods" do
    it "returns full_name correctly" do
      user.name = "Heaven Addis"
      expect(user.full_name).to eq("Heaven Addis")
    end
  end
end
