# spec/requests/users_spec.rb
require 'rails_helper'

RSpec.describe "Users", type: :request do
  let!(:user) { create(:user) }  # using FactoryBot

  describe "GET /users" do
    it "returns a successful response" do
      get users_path
      expect(response).to have_http_status(:ok)
      expect(response.body).to include(user.name)
    end
  end

  describe "GET /users/:id" do
    it "shows the user" do
      get user_path(user)
      expect(response).to have_http_status(:ok)
      expect(response.body).to include(user.email)
    end
  end

  describe "POST /users" do
    it "creates a new user" do
      expect {
        post users_path, params: { user: { name: "Heaven", email: "heaven@example.com", password: "password" } }
      }.to change(User, :count).by(1)

      expect(response).to redirect_to(User.last)
    end
  end

  describe "PATCH /users/:id" do
    it "updates the user" do
      patch user_path(user), params: { user: { name: "Updated Name" } }
      expect(user.reload.name).to eq("Updated Name")
      expect(response).to redirect_to(user)
    end
  end

  describe "DELETE /users/:id" do
    it "deletes the user" do
      expect {
        delete user_path(user)
      }.to change(User, :count).by(-1)

      expect(response).to redirect_to(users_path)
    end
  end
end