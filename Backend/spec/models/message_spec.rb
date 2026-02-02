require 'rails_helper'

RSpec.describe Message, type: :model do
  let(:message) { build(:message) }

  context "validations" do
    it "is valid with valid attributes" do
      expect(message).to be_valid
    end

    it "is invalid without a sender" do
      message.sender = nil
      expect(message).not_to be_valid
      expect(message.errors[:sender]).to include("must exist")
    end

    it "is invalid without a receiver" do
      message.receiver = nil
      expect(message).not_to be_valid
      expect(message.errors[:receiver]).to include("must exist")
    end

    it "is invalid without a swap agreement" do
      message.swap = nil
      expect(message).not_to be_valid
      expect(message.errors[:swap]).to include("must exist")
    end

    it "is invalid without content" do
      message.content = nil
      expect(message).not_to be_valid
      expect(message.errors[:content]).to include("can't be blank")
    end
  end

  context "associations" do
    it "belongs to a sender (User)" do
      user = create(:user)
      message.sender = user
      expect(message.sender).to eq(user)
    end

    it "belongs to a receiver (User)" do
      user = create(:user)
      message.receiver = user
      expect(message.receiver).to eq(user)
    end

    it "belongs to a swap agreement" do
      swap = create(:swap_agreement)
      message.swap = swap
      expect(message.swap).to eq(swap)
    end
  end

  context "behavior" do
    it "is unread by default" do
      expect(message.is_read).to be false
    end

    it "can be marked as read" do
      message.is_read = true
      expect(message.is_read).to be true
    end

    it "records created_at when saved" do
      message.save!
      expect(message.created_at).not_to be_nil
    end
  end

  context "database persistence" do
    it "saves to database with valid attributes" do
      expect { message.save }.to change(Message, :count).by(1)
    end

    it "does not save with invalid attributes" do
      message.content = nil
      expect { message.save }.not_to change(Message, :count)
    end
  end

  context "factory" do
    it "builds valid message" do
      expect(build(:message)).to be_valid
    end

    it "creates valid message" do
      expect(create(:message)).to be_persisted
    end
  end

  context "attributes" do
    it "has content" do
      message.content = "Hello world"
      expect(message.content).to eq("Hello world")
    end

    it "has is_read defaulting to false" do
      expect(message.is_read).to be false
    end
  end

  context "associations details" do
    it "has correct foreign keys" do
      message.save
      expect(message.sender_id).not_to be_nil
      expect(message.receiver_id).not_to be_nil
      expect(message.swap_id).not_to be_nil
    end

    it "can access associated records" do
      message.save
      expect(message.sender).to be_persisted
      expect(message.receiver).to be_persisted
      expect(message.swap).to be_persisted
    end
  end
end
