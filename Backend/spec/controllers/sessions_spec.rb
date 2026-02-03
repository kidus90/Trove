# spec/requests/sessions_spec.rb
require 'rails_helper'

RSpec.describe "Sessions", type: :request do
  let!(:user) { create(:user, email: "heaven@example.com", password: "password") }

  describe "GET /login" do
    it "renders the login page" do
      get login_path
      expect(response).to have_http_status(:ok)
      expect(response.body).to include("Log in")
    end
  end

  describe "POST /login" do
    context "with valid credentials" do
      it "logs the user in and redirects" do
        post login_path, params: { session: { email: user.email, password: "password" } }
        expect(session[:user_id]).to eq(user.id)
        expect(response).to redirect_to(user_path(user))
      end
    end

    context "with invalid credentials" do
      it "re-renders the login page with error" do
        post login_path, params: { session: { email: user.email, password: "wrong" } }
        expect(session[:user_id]).to be_nil
        expect(response.body).to include("Invalid email or password")
      end
    end
  end

  describe "DELETE /logout" do
    it "logs the user out and redirects" do
      # First log in
      post login_path, params: { session: { email: user.email, password: "password" } }
      expect(session[:user_id]).to eq(user.id)

      # Then log out
      delete logout_path
      expect(session[:user_id]).to be_nil
      expect(response).to redirect_to(root_path)
    end
  end
end