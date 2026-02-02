FactoryBot.define do
  factory :swap_agreement do
    association :book1, factory: :book
    association :book2, factory: :book
    association :user1, factory: :user
    association :user2, factory: :user
    status { "Pending" } # pending by default
    created_time { Time.current }
    closed_time { nil }
  end
end
