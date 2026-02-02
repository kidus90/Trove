require 'rails_helper'

RSpec.describe SwapAgreement, type: :model do
  let(:swap_agreement) { build(:swap_agreement) }

  context "validations" do
    it "is valid with valid attributes" do
      expect(swap_agreement).to be_valid
    end

    it "is invalid without book1" do
      swap_agreement.book1 = nil
      expect(swap_agreement).not_to be_valid
      expect(swap_agreement.errors[:book1]).to include("must exist")
    end

    it "is invalid without book2" do
      swap_agreement.book2 = nil
      expect(swap_agreement).not_to be_valid
      expect(swap_agreement.errors[:book2]).to include("must exist")
    end

    it "is invalid without user1" do
      swap_agreement.user1 = nil
      expect(swap_agreement).not_to be_valid
      expect(swap_agreement.errors[:user1]).to include("must exist")
    end

    it "is invalid without user2" do
      swap_agreement.user2 = nil
      expect(swap_agreement).not_to be_valid
      expect(swap_agreement.errors[:user2]).to include("must exist")
    end

    it "is invalid without created_time" do
      swap_agreement.created_time = nil
      expect(swap_agreement).not_to be_valid
      expect(swap_agreement.errors[:created_time]).to include("can't be blank")
    end
  end

  context "associations" do
    it "belongs to book1 and book2" do
      expect(swap_agreement.book1).to be_a(Book)
      expect(swap_agreement.book2).to be_a(Book)
    end

    it "belongs to user1 and user2" do
      expect(swap_agreement.user1).to be_a(User)
      expect(swap_agreement.user2).to be_a(User)
    end
  end

  context "enums" do
    it "can be pending" do
      swap_agreement.status = :pending
      expect(swap_agreement.status).to eq("pending")
    end

    it "can be active" do
      swap_agreement.status = :active
      expect(swap_agreement.status).to eq("active")
    end

    it "can be closed" do
      swap_agreement.status = :closed
      expect(swap_agreement.status).to eq("closed")
    end
  end

  context "lifecycle" do
    it "can be closed with a closed_time" do
      swap_agreement.update(status: :closed, closed_time: Time.current)
      expect(swap_agreement.closed_time).not_to be_nil
      expect(swap_agreement.status).to eq("closed")
    end
  end
end
