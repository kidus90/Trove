require "rails_helper"

RSpec.describe "Users", type: :request do
  describe "POST /users" do
    it "creates a user" do
      expect {
        post "/users", params: { user: { name: "Heaven", email: "heaven@bitscollege.edu.et", password: "password" } }
      }.to change(User, :count).by(1)

      expect(response).to have_http_status(:created)
      expect(json["user"]["email"]).to eq("heaven@bitscollege.edu.et")
      expect(json["user"]).not_to have_key("password_digest")
    end

    it "rejects an email outside the college domain" do
      expect {
        post "/users", params: { user: { name: "Heaven", email: "heaven@example.com", password: "password" } }
      }.not_to change(User, :count)

      expect(response).to have_http_status(:unprocessable_entity)
    end
  end

  describe "GET /me" do
    it "returns the current user's profile" do
      user = create(:user)
      get "/me", headers: auth_headers_for(user)
      expect(response).to have_http_status(:ok)
      expect(json).to include("id" => user.id, "name" => user.name, "email" => user.email)
    end
  end
end
