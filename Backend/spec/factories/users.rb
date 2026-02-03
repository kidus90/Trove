FactoryBot.define do
  factory :user do
    name { Faker::Name.name }
    username { Faker::Internet.unique.username }
    email { "#{Faker::Internet.unique.username}@bitscollege.edu.et" }
    password { Faker::Internet.password(min_length: 8) }
  end
end
