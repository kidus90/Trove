class ApplicationController < ActionController::Base
  skip_before_action :verify_authenticity_token

  def current_user
    return @current_user if @current_user

    token = request.headers['Authorization']&.split(' ')&.last
    return nil unless token

    begin
      decoded = JWT.decode(token, Rails.application.secret_key_base, true, algorithm: 'HS256')
      @current_user = User.find(decoded[0]['user_id'])
    rescue JWT::DecodeError
      nil
    end
  end

  def authenticate_user!
    render json: { error: 'Unauthorized' }, status: :unauthorized unless current_user
  end
end
