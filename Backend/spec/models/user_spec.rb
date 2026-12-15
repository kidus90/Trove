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
      create(:user, email: "duplicate@bitscollege.edu.et")
      duplicate_user = build(:user, email: "duplicate@bitscollege.edu.et")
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

    it "is invalid with invalid email format" do
      user.email = "invalid@email.com"
      expect(user).not_to be_valid
      expect(user.errors[:email]).to include("must be a valid .edu college email address")
    end

    it "is valid with correct email format" do
      user.email = "test@bitscollege.edu.et"
      expect(user).to be_valid
    end

    it "is invalid with duplicate username" do
      create(:user, username: "duplicate")
      duplicate_user = build(:user, username: "duplicate")
      expect(duplicate_user).not_to be_valid
      expect(duplicate_user.errors[:username]).to include("has already been taken")
    end

    it "is invalid with negative points" do
      user.points = -10
      expect(user).not_to be_valid
      expect(user.errors[:points]).to include("must be greater than or equal to 0")
    end

    it "is invalid with rating above 5" do
      user.rating = 6
      expect(user).not_to be_valid
      expect(user.errors[:rating]).to include("must be less than or equal to 5")
    end

    it "is invalid with negative rating" do
      user.rating = -1
      expect(user).not_to be_valid
      expect(user.errors[:rating]).to include("must be greater than or equal to 0")
    end

    it "is valid with rating between 0 and 5" do
      [ 0, 2.5, 5 ].each do |rating|
        user.rating = rating
        expect(user).to be_valid
      end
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

    it "has many saved_books" do
      user.save!
      saved_book1 = create(:saved_book, user: user)
      saved_book2 = create(:saved_book, user: user)
      expect(user.saved_books).to include(saved_book1, saved_book2)
    end

    it "has many favorites through saved_books" do
      user.save!
      book1 = create(:book)
      book2 = create(:book)
      create(:saved_book, user: user, book: book1)
      create(:saved_book, user: user, book: book2)
      expect(user.favorites).to include(book1, book2)
    end
  end

  context "custom methods" do
    it "returns correct saved_books_count" do
      user.save!
      create(:saved_book, user: user)
      create(:saved_book, user: user)
      expect(user.saved_books_count).to eq(2)
    end
  end

  context "has_secure_password" do
    it "authenticates with correct password" do
      user.password = "password123"
      user.save!
      expect(user.authenticate("password123")).to eq(user)
    end

    it "does not authenticate with incorrect password" do
      user.password = "password123"
      user.save!
      expect(user.authenticate("wrong")).to be false
    end
  end

  context "database persistence" do
    it "saves to database with valid attributes" do
      expect { user.save }.to change(User, :count).by(1)
    end

    it "does not save with invalid attributes" do
      user.email = nil
      expect { user.save }.not_to change(User, :count)
    end
  end

  context "factory" do
    it "builds valid user" do
      expect(build(:user)).to be_valid
    end

    it "creates valid user" do
      expect(create(:user)).to be_persisted
    end
  end

  context "attributes" do
    it "has default points of 0" do
      expect(user.points).to eq(0)
    end

    it "has default rating of 5.0" do
      expect(user.rating).to eq(5.0)
    end
  end
end
