module AuthHelpers
  def auth_headers_for(user)
    token = JWT.encode({ user_id: user.id }, Rails.application.secret_key_base, "HS256")
    { "Authorization" => "Bearer #{token}" }
  end

  def json
    JSON.parse(response.body)
  end
end

RSpec.configure do |config|
  config.include AuthHelpers, type: :request
end
