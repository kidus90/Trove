class SettingsController < ApplicationController
  before_action :authenticate_user!

  def update_profile
    if current_user.update(profile_params)
      render json: { user: current_user }, status: :ok
    else
      render json: { errors: current_user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update_password
    current_password = params[:current_password]
    unless current_user.authenticate(current_password)
      return render json: { error: 'Current password is incorrect' }, status: :unauthorized
    end

    if current_user.update(password_params)
      render json: { message: 'Password updated' }, status: :ok
    else
      render json: { errors: current_user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update_email_prefs
    prefs = params.permit(:newsletter, :notifications)
    setting = current_user.setting || current_user.build_setting
    if setting.update(prefs.to_h.transform_values { |v| ActiveModel::Type::Boolean.new.cast(v) })
      render json: { settings: setting }, status: :ok
    else
      render json: { errors: setting.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def profile_params
    params.permit(:name, :username, :email, :profile_pic)
  end

  def password_params
    params.permit(:password, :password_confirmation)
  end
end
