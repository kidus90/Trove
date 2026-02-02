FactoryBot.define do
  factory :swap_action do
    association :user
    association :book
    action_type { 0 } # like
    created_time { Time.current }
  end
end
