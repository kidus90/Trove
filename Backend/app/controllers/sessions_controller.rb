class SessionsController < ApplicationController
  def create
    user = User.find_by(email: params[:email]) || User.find_by(username: params[:email])

    if user&.authenticate(params[:password])
      token = JWT.encode({ user_id: user.id }, Rails.application.secret_key_base, 'HS256')
      render json: { user: user.as_json(except: [:password_digest]), token: token, message: "Login successful" }, status: :ok
    else
      render json: { error: "Invalid email/username or password" }, status: :unauthorized
    end
  end

  def destroy
    render json: { message: "Logged out successfully" }, status: :ok
  end
end