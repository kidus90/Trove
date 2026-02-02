require 'rails_helper'

RSpec.describe Transaction, type: :model do
  let(:transaction) { build(:transaction) }

  context "validations" do
    it "is valid with valid attributes" do
      expect(transaction).to be_valid
    end

    it "is invalid without a user" do
      transaction.user = nil
      expect(transaction).not_to be_valid
      expect(transaction.errors[:user]).to include("must exist")
    end

    it "is invalid without an amount" do
      transaction.amount = nil
      expect(transaction).not_to be_valid
      expect(transaction.errors[:amount]).to include("can't be blank")
    end

    it "is invalid with a negative amount" do
      transaction.amount = -50
      expect(transaction).not_to be_valid
      expect(transaction.errors[:amount]).to include("must be greater than 0")
    end

    it "is invalid without a transaction_type" do
      transaction.transaction_type = nil
      expect(transaction).not_to be_valid
      expect(transaction.errors[:transaction_type]).to include("can't be blank")
    end

    it "is invalid without a status" do
      transaction.status = nil
      expect(transaction).not_to be_valid
      expect(transaction.errors[:status]).to include("can't be blank")
    end
  end

  context "associations" do
    it "belongs to a user" do
      user = create(:user)
      transaction.user = user
      expect(transaction.user).to eq(user)
    end
  end

  context "enums" do
    it "can be a deposit" do
      transaction.transaction_type = :deposit
      expect(transaction.transaction_type).to eq("deposit")
    end

    it "can be a withdrawal" do
      transaction.transaction_type = :withdrawal
      expect(transaction.transaction_type).to eq("withdrawal")
    end

    it "can be pending" do
      transaction.status = :pending
      expect(transaction.status).to eq("pending")
    end

    it "can be completed" do
      transaction.status = :completed
      expect(transaction.status).to eq("completed")
    end
  end

  context "timestamps" do
    it "records created_at when saved" do
      transaction.save!
      expect(transaction.created_at).not_to be_nil
    end
  end
end
