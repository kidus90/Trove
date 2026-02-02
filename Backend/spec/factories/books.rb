FactoryBot.define do
  factory :book do
    title       { Faker::Book.title }
    author      { Faker::Book.author }
    year        { Faker::Number.between(from: 1900, to: 2025) }
    genre       { "Fiction" } # adjust if using enum
    edition     { "First" }
    condition   { "New" }
    description { Faker::Lorem.paragraph }
    image_url   { Faker::Internet.url }
    price       { Faker::Commerce.price(range: 5..50.0) }
    status      { "pending" } # adjust if using enum
    owner       { association :user }
  end
end
