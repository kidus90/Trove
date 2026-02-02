FactoryBot.define do
  factory :transaction do
    association :user
    amount { Faker::Commerce.price(range: 10..500.0) }
    transaction_type { 0 } # cash
    status { "Pending" } # pending by default
    created_at { Time.current }
  end
end
