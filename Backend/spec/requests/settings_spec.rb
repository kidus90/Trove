require 'rails_helper'

RSpec.describe 'Settings API', type: :request do
  let(:user) { User.create!(email: 'test@bitscollege.edu.et', username: 'test', name: 'Test User', password: 'password') }
  let(:token) { JWT.encode({ user_id: user.id }, Rails.application.secret_key_base, 'HS256') }

  describe 'PATCH /settings/profile' do
    it 'updates profile' do
      patch '/settings/profile', params: { name: 'New Name' }, headers: { 'Authorization' => "Bearer #{token}" }
      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body)['user']['name']).to eq('New Name')
    end
  end

  describe 'PATCH /settings/password' do
    it 'requires current password' do
      patch '/settings/password', params: { current_password: 'password', password: 'newpass', password_confirmation: 'newpass' }, headers: { 'Authorization' => "Bearer #{token}" }
      expect(response).to have_http_status(:ok)
    end
  end

  describe 'PATCH /settings/email_prefs' do
    it 'updates email prefs' do
      patch '/settings/email_prefs', params: { newsletter: false, notifications: true }, headers: { 'Authorization' => "Bearer #{token}" }
      expect(response).to have_http_status(:ok)
      body = JSON.parse(response.body)
      expect(body['settings']['newsletter']).to eq(false)
    end
  end
end
