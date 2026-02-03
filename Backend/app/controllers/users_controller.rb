class UsersController < ApplicationController
  def create
    user_params_with_username = user_params.merge(username: user_params[:email])
    user = User.new(user_params_with_username)
    if user.save
      render json: { user: user.as_json(except: [:password_digest]), message: "User created successfully" }, status: :created
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def user_params
    params.require(:user).permit(:name, :email, :password, :password_confirmation)
  end
end