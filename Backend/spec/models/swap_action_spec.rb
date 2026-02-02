require 'rails_helper'

RSpec.describe SwapAction, type: :model do
  let(:swap_action) { build(:swap_action) }

  context "validations" do
    it "is valid with valid attributes" do
      expect(swap_action).to be_valid
    end

    it "is invalid without a user" do
      swap_action.user = nil
      expect(swap_action).not_to be_valid
      expect(swap_action.errors[:user]).to include("must exist")
    end

    it "is invalid without a book" do
      swap_action.book = nil
      expect(swap_action).not_to be_valid
      expect(swap_action.errors[:book]).to include("must exist")
    end

    it "is invalid without an action_type" do
      swap_action.action_type = nil
      expect(swap_action).not_to be_valid
      expect(swap_action.errors[:action_type]).to include("can't be blank")
    end

    it "is invalid without created_time" do
      swap_action.created_time = nil
      expect(swap_action).not_to be_valid
      expect(swap_action.errors[:created_time]).to include("can't be blank")
    end
  end

  context "associations" do
    it "belongs to a user" do
      user = create(:user)
      swap_action.user = user
      expect(swap_action.user).to eq(user)
    end

    it "belongs to a book" do
      book = create(:book)
      swap_action.book = book
      expect(swap_action.book).to eq(book)
    end
  end

  context "enums" do
    it "can be requested" do
      swap_action.action_type = :requested
      expect(swap_action.action_type).to eq("requested")
    end

    it "can be accepted" do
      swap_action.action_type = :accepted
      expect(swap_action.action_type).to eq("accepted")
    end

    it "can be declined" do
      swap_action.action_type = :declined
      expect(swap_action.action_type).to eq("declined")
    end
  end
end
