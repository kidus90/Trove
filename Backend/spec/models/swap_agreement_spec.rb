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

    it "is invalid without status" do
      swap_agreement.status = nil
      expect(swap_agreement).not_to be_valid
      expect(swap_agreement.errors[:status]).to include("can't be blank")
    end

    it "is invalid when book1 and book2 are the same" do
      same_book = create(:book)
      swap_agreement.book1 = same_book
      swap_agreement.book2 = same_book
      expect(swap_agreement).not_to be_valid
      expect(swap_agreement.errors[:book2]).to include("must be different from book1")
    end

    it "is invalid when user1 and user2 are the same" do
      same_user = create(:user)
      swap_agreement.user1 = same_user
      swap_agreement.user2 = same_user
      expect(swap_agreement).not_to be_valid
      expect(swap_agreement.errors[:user2]).to include("must be different from user1")
    end

    it "is invalid when status is closed without closed_time" do
      swap_agreement.status = :closed
      swap_agreement.closed_time = nil
      expect(swap_agreement).not_to be_valid
      expect(swap_agreement.errors[:closed_time]).to include("can't be blank")
    end

    it "is valid when status is closed with closed_time" do
      swap_agreement.status = :closed
      swap_agreement.user1_acceptance = true
      swap_agreement.user2_acceptance = true
      swap_agreement.closed_time = Time.current
      expect(swap_agreement).to be_valid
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

    it "has correct enum values" do
      expect(SwapAgreement.statuses).to eq({ "pending" => "pending", "active" => "active", "closed" => "closed", "completed" => "completed" })
    end

    it "is invalid with unknown status" do
      expect { swap_agreement.status = :unknown }.to raise_error(ArgumentError)
    end
  end

  context "lifecycle" do
    it "can be closed with a closed_time" do
      swap_agreement.update(status: :closed, closed_time: Time.current)
      expect(swap_agreement.closed_time).not_to be_nil
      expect(swap_agreement.status).to eq("closed")
    end

    it "can transition from pending to active" do
      swap_agreement.status = :pending
      swap_agreement.save
      swap_agreement.update(status: :active)
      expect(swap_agreement.status).to eq("active")
    end

    it "sets closed_time when transitioning to closed" do
      swap_agreement.status = :pending
      swap_agreement.save
      time_before = Time.current
      swap_agreement.update(status: :closed, closed_time: time_before)
      expect(swap_agreement.closed_time).to be_within(1.second).of(time_before)
    end
  end

  context "database persistence" do
    it "saves to database with valid attributes" do
      expect { swap_agreement.save }.to change(SwapAgreement, :count).by(1)
    end

    it "does not save with invalid attributes" do
      swap_agreement.book1 = nil
      expect { swap_agreement.save }.not_to change(SwapAgreement, :count)
    end
  end

  context "custom validations" do
    describe "#books_must_be_different" do
      it "adds error when books are the same" do
        same_book = create(:book)
        swap_agreement.book1 = same_book
        swap_agreement.book2 = same_book
        swap_agreement.valid?
        expect(swap_agreement.errors[:book2]).to include("must be different from book1")
      end

      it "does not add error when books are different" do
        swap_agreement.valid?
        expect(swap_agreement.errors[:book2]).not_to include("must be different from book1")
      end
    end

    describe "#users_must_be_different" do
      it "adds error when users are the same" do
        same_user = create(:user)
        swap_agreement.user1 = same_user
        swap_agreement.user2 = same_user
        swap_agreement.valid?
        expect(swap_agreement.errors[:user2]).to include("must be different from user1")
      end

      it "does not add error when users are different" do
        swap_agreement.valid?
        expect(swap_agreement.errors[:user2]).not_to include("must be different from user1")
      end
    end
  end

  context "enum methods" do
    it "responds to status predicates" do
      swap_agreement.status = :pending
      expect(swap_agreement.pending?).to be true
      expect(swap_agreement.active?).to be false
      expect(swap_agreement.closed?).to be false

      swap_agreement.status = :active
      expect(swap_agreement.pending?).to be false
      expect(swap_agreement.active?).to be true
      expect(swap_agreement.closed?).to be false

      swap_agreement.status = :closed
      expect(swap_agreement.pending?).to be false
      expect(swap_agreement.active?).to be false
      expect(swap_agreement.closed?).to be true
    end
  end

  context "timestamps" do
    it "has created_time set" do
      swap_agreement.save
      expect(swap_agreement.created_time).not_to be_nil
      expect(swap_agreement.created_time).to be_a(Time)
    end

    it "has closed_time nil for non-closed status" do
      swap_agreement.status = :pending
      swap_agreement.save
      expect(swap_agreement.closed_time).to be_nil

      swap_agreement.status = :active
      swap_agreement.save
      expect(swap_agreement.closed_time).to be_nil
    end

    it "has closed_time set for closed status" do
      swap_agreement.status = :closed
      swap_agreement.closed_time = Time.current
      swap_agreement.save
      expect(swap_agreement.closed_time).not_to be_nil
    end
  end

  context "associations details" do
    it "has correct foreign keys" do
      swap_agreement.save
      expect(swap_agreement.book1_id).not_to be_nil
      expect(swap_agreement.book2_id).not_to be_nil
      expect(swap_agreement.user1_id).not_to be_nil
      expect(swap_agreement.user2_id).not_to be_nil
    end

    it "can access associated records" do
      swap_agreement.save
      expect(swap_agreement.book1).to be_persisted
      expect(swap_agreement.book2).to be_persisted
      expect(swap_agreement.user1).to be_persisted
      expect(swap_agreement.user2).to be_persisted
    end
  end

  context "factory" do
    it "builds valid swap_agreement" do
      expect(build(:swap_agreement)).to be_valid
    end

    it "creates valid swap_agreement" do
      expect(create(:swap_agreement)).to be_persisted
    end

    it "has correct default status" do
      expect(build(:swap_agreement).status).to eq("pending")
    end

    it "has nil closed_time by default" do
      expect(build(:swap_agreement).closed_time).to be_nil
    end
  end

  context "edge cases" do
    it "is invalid with nil created_time" do
      swap_agreement.created_time = nil
      expect(swap_agreement).not_to be_valid
    end

    it "is valid with past created_time" do
      swap_agreement.created_time = 1.day.ago
      expect(swap_agreement).to be_valid
    end

    it "is valid with future created_time" do
      swap_agreement.created_time = 1.day.from_now
      expect(swap_agreement).to be_valid
    end

    it "is valid when status is closed and closed_time is in future" do
      swap_agreement.status = :closed
      swap_agreement.user1_acceptance = true
      swap_agreement.user2_acceptance = true
      swap_agreement.closed_time = 1.day.from_now
      expect(swap_agreement).to be_valid # assuming no validation on future dates
    end

    it "is valid when status is closed and closed_time is before created_time" do
      swap_agreement.status = :closed
      swap_agreement.user1_acceptance = true
      swap_agreement.user2_acceptance = true
      swap_agreement.created_time = Time.current
      swap_agreement.closed_time = 1.day.ago
      expect(swap_agreement).to be_valid # assuming no validation on order
    end
  end

  context "database constraints" do
    it "enforces foreign key constraints" do
      swap_agreement.book1_id = 99999 # non-existent id
      expect { swap_agreement.save(validate: false) }.to raise_error(ActiveRecord::InvalidForeignKey)
    end
  end
end
