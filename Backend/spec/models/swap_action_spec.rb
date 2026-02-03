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

  context "enums" do
    it "has valid action_types" do
      expect(SwapAction.action_types).to eq({ "like" => 0, "dislike" => 1, "saved" => 2 })
    end

    it "can be like" do
      swap_action.action_type = :like
      expect(swap_action.action_type).to eq("like")
    end

    it "can be dislike" do
      swap_action.action_type = :dislike
      expect(swap_action.action_type).to eq("dislike")
    end

    it "can be saved" do
      swap_action.action_type = :saved
      expect(swap_action.action_type).to eq("saved")
    end

    it "is invalid with unknown action_type" do
      expect { swap_action.action_type = :unknown }.to raise_error(ArgumentError)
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

  context "database persistence" do
    it "saves to database with valid attributes" do
      expect { swap_action.save }.to change(SwapAction, :count).by(1)
    end

    it "does not save with invalid attributes" do
      swap_action.action_type = nil
      expect { swap_action.save }.not_to change(SwapAction, :count)
    end
  end

  context "factory" do
    it "builds valid swap_action" do
      expect(build(:swap_action)).to be_valid
    end

    it "creates valid swap_action" do
      expect(create(:swap_action)).to be_persisted
    end

    it "has correct default action_type" do
      expect(build(:swap_action).action_type).to eq("like")
    end
  end

  context "attributes" do
    it "has action_type" do
      swap_action.action_type = 1
      expect(swap_action.action_type).to eq("dislike")
    end

    it "has created_time" do
      time = Time.current
      swap_action.created_time = time
      expect(swap_action.created_time).to be_within(1.second).of(time)
    end
  end

  context "associations details" do
    it "has correct foreign keys" do
      swap_action.save
      expect(swap_action.user_id).not_to be_nil
      expect(swap_action.book_id).not_to be_nil
    end

    it "can access associated records" do
      swap_action.save
      expect(swap_action.user).to be_persisted
      expect(swap_action.book).to be_persisted
    end
  end

  context "matching system" do
    let(:user_a) { create(:user) }
    let(:user_b) { create(:user) }
    let(:book_a) { create(:book, owner: user_a) }
    let(:book_b) { create(:book, owner: user_b) }

    it "creates a pending swap_agreement on mutual like" do
      create(:swap_action, user: user_a, book: book_b, action_type: :like)

      expect {
        create(:swap_action, user: user_b, book: book_a, action_type: :like)
      }.to change(SwapAgreement, :count).by(1)

      agreement = SwapAgreement.last
      expect(agreement.status).to eq("pending")
      expect([agreement.user1, agreement.user2]).to match_array([user_a, user_b])
      expect([agreement.book1, agreement.book2]).to match_array([book_a, book_b])
    end

    it "does not create a swap_agreement without mutual like" do
      expect {
        create(:swap_action, user: user_a, book: book_b, action_type: :like)
      }.not_to change(SwapAgreement, :count)
    end

    it "does not create duplicate swap_agreements for repeated likes" do
      create(:swap_action, user: user_a, book: book_b, action_type: :like)

      expect {
        create(:swap_action, user: user_b, book: book_a, action_type: :like)
      }.to change(SwapAgreement, :count).by(1)

      expect {
        create(:swap_action, user: user_a, book: book_b, action_type: :like)
      }.not_to change(SwapAgreement, :count)
    end

    it "sets matched_swap_agreement on the triggering like" do
      create(:swap_action, user: user_a, book: book_b, action_type: :like)

      triggering_like = create(:swap_action, user: user_b, book: book_a, action_type: :like)

      expect(triggering_like.matched_swap_agreement).to be_present
      agreement = triggering_like.matched_swap_agreement

      expect(agreement).to be_persisted
      expect(agreement.status).to eq("pending")
      expect([agreement.user1, agreement.user2]).to match_array([user_a, user_b])
      expect([agreement.book1, agreement.book2]).to match_array([book_a, book_b])
      expect(agreement.created_time).to be_within(5.seconds).of(Time.current)
    end

    it "does not create a swap_agreement when a user likes their own book" do
      own_book = create(:book, owner: user_a)

      expect {
        create(:swap_action, user: user_a, book: own_book, action_type: :like)
      }.not_to change(SwapAgreement, :count)
    end

    it "only runs matching logic for like actions" do
      create(:swap_action, user: user_a, book: book_b, action_type: :dislike)
      create(:swap_action, user: user_b, book: book_a, action_type: :dislike)

      expect(SwapAgreement.count).to eq(0)

      create(:swap_action, user: user_a, book: book_b, action_type: :saved)
      create(:swap_action, user: user_b, book: book_a, action_type: :saved)

      expect(SwapAgreement.count).to eq(0)
    end
  end
end
