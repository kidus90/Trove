FactoryBot.define do
  factory :swap_action do
    association :user
    association :book
    action_type { "Like" } # requested by default
    created_time { Time.current }
  end
end
