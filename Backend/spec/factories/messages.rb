FactoryBot.define do
  factory :message do
    association :sender, factory: :user
    association :receiver, factory: :user
    association :swap, factory: :swap_agreement
    content { Faker::Lorem.sentence(word_count: 8) }
    is_read { false }
    created_at { Time.current }
  end
end
