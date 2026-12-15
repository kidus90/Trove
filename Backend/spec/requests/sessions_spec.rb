require "rails_helper"

RSpec.describe "Sessions", type: :request do
  let!(:user) { create(:user, email: "heaven@bitscollege.edu.et", password: "password") }

  describe "POST /login" do
    it "returns a token and the user for valid credentials" do
      post "/login", params: { email: user.email, password: "password" }
      expect(response).to have_http_status(:ok)
      expect(json["token"]).to be_present
      expect(json["user"]["id"]).to eq(user.id)
      expect(json["user"]).not_to have_key("password_digest")
    end

    it "accepts the username in place of the email" do
      post "/login", params: { email: user.username, password: "password" }
      expect(response).to have_http_status(:ok)
    end

    it "returns 401 for a wrong password" do
      post "/login", params: { email: user.email, password: "wrong" }
      expect(response).to have_http_status(:unauthorized)
      expect(json["error"]).to eq("Invalid email/username or password")
    end
  end

  describe "DELETE /logout" do
    it "responds with a success message" do
      delete "/logout"
      expect(response).to have_http_status(:ok)
      expect(json["message"]).to eq("Logged out successfully")
    end
  end
end
