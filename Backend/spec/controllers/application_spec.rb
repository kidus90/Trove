# spec/controllers/application_controller_spec.rb
require 'rails_helper'

RSpec.describe ApplicationController, type: :controller do
  controller do
    # Create a dummy controller inheriting from ApplicationController
    before_action :require_login, only: [:restricted]

    def index
      render plain: "Hello World"
    end

    def restricted
      render plain: "Restricted Area"
    end
  end

  let(:user) { create(:user) }

  describe "#current_user" do
    it "returns the logged-in user when session is set" do
      session[:user_id] = user.id
      expect(controller.current_user).to eq(user)
    end

    it "returns nil when no user is logged in" do
      session[:user_id] = nil
      expect(controller.current_user).to be_nil
    end
  end

  describe "before_action :require_login" do
    context "when user is logged in" do
      it "allows access" do
        session[:user_id] = user.id
        get :restricted
        expect(response.body).to eq("Restricted Area")
      end
    end

    context "when user is not logged in" do
      it "redirects to login" do
        get :restricted
        expect(response).to redirect_to(login_path)
        expect(flash[:alert]).to eq("You must be logged in to access this section")
      end
    end
  end
end