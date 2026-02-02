FactoryBot.define do
  factory :book do
    title       { Faker::Book.title }
    author      { Faker::Book.author }
    year        { Faker::Number.between(from: 1900, to: 2025) }
    genre       { 0 } # fiction
    edition     { "First" }
    condition   { 0 } # new
    description { Faker::Lorem.paragraph }
    image_url   { Faker::Internet.url }
    price       { Faker::Commerce.price(range: 5..50.0) }
    owner       { association :user }
  end
end
