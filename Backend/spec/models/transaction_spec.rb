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

    it "is invalid with zero amount" do
      transaction.amount = 0
      expect(transaction).not_to be_valid
      expect(transaction.errors[:amount]).to include("must be greater than 0")
    end

    it "is valid with positive amount" do
      transaction.amount = 10.50
      expect(transaction).to be_valid
    end
  end

  context "enums" do
    it "has valid transaction_types" do
      expect(Transaction.transaction_types).to eq({ "cash" => 0, "bank" => 1, "transfer" => 2 })
    end

    it "can be cash" do
      transaction.transaction_type = :cash
      expect(transaction.transaction_type).to eq("cash")
    end

    it "can be bank" do
      transaction.transaction_type = :bank
      expect(transaction.transaction_type).to eq("bank")
    end

    it "can be transfer" do
      transaction.transaction_type = :transfer
      expect(transaction.transaction_type).to eq("transfer")
    end

    it "is invalid with unknown transaction_type" do
      expect { transaction.transaction_type = :unknown }.to raise_error(ArgumentError)
    end
  end

  context "associations" do
    it "belongs to a user" do
      user = create(:user)
      transaction.user = user
      expect(transaction.user).to eq(user)
    end
  end

  context "database persistence" do
    it "saves to database with valid attributes" do
      expect { transaction.save }.to change(Transaction, :count).by(1)
    end

    it "does not save with invalid attributes" do
      transaction.amount = nil
      expect { transaction.save }.not_to change(Transaction, :count)
    end
  end

  context "factory" do
    it "builds valid transaction" do
      expect(build(:transaction)).to be_valid
    end

    it "creates valid transaction" do
      expect(create(:transaction)).to be_persisted
    end

    it "has correct default transaction_type" do
      expect(build(:transaction).transaction_type).to eq("cash")
    end

    it "has correct default status" do
      expect(build(:transaction).status).to eq("Pending")
    end
  end

  context "attributes" do
    it "has transaction_type" do
      transaction.transaction_type = 1
      expect(transaction.transaction_type).to eq("bank")
    end

    it "has status" do
      transaction.status = "Completed"
      expect(transaction.status).to eq("Completed")
    end

    it "has amount as decimal" do
      transaction.amount = 99.99
      expect(transaction.amount).to eq(99.99)
    end
  end

  context "associations details" do
    it "has correct foreign key" do
      transaction.save
      expect(transaction.user_id).not_to be_nil
    end

    it "can access associated user" do
      transaction.save
      expect(transaction.user).to be_persisted
    end
  end

  context "timestamps" do
    it "records created_at when saved" do
      transaction.save!
      expect(transaction.created_at).not_to be_nil
    end
  end
end
