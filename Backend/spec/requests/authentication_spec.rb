require "rails_helper"

# Covers ApplicationController#current_user / #authenticate_user! (JWT bearer tokens)
RSpec.describe "Authentication", type: :request do
  let(:user) { create(:user) }

  it "allows access to a protected endpoint with a valid token" do
    get "/me", headers: auth_headers_for(user)
    expect(response).to have_http_status(:ok)
    expect(json["id"]).to eq(user.id)
  end

  it "rejects requests without a token" do
    get "/me"
    expect(response).to have_http_status(:unauthorized)
    expect(json["error"]).to eq("Unauthorized")
  end

  it "rejects requests with an invalid token" do
    get "/me", headers: { "Authorization" => "Bearer not-a-real-token" }
    expect(response).to have_http_status(:unauthorized)
  end
end
