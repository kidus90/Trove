class SwapAgreementsController < ApplicationController
  before_action :authenticate_user!

  def confirm
    swap_agreement = SwapAgreement.find(params[:id])

    # Check if the current user is part of the swap
    unless [swap_agreement.user1_id, swap_agreement.user2_id].include?(current_user.id)
      return render json: { error: 'Unauthorized' }, status: :unauthorized
    end

    # Determine which acceptance to update
    if current_user.id == swap_agreement.user1_id
      swap_agreement.update(user1_acceptance: true)
    elsif current_user.id == swap_agreement.user2_id
      swap_agreement.update(user2_acceptance: true)
    end

    if swap_agreement.errors.any?
      render json: { errors: swap_agreement.errors.full_messages }, status: :unprocessable_entity
    else
      render json: { message: 'Exchange confirmed', user1_acceptance: swap_agreement.user1_acceptance, user2_acceptance: swap_agreement.user2_acceptance, status: swap_agreement.status }
    end
  end
end