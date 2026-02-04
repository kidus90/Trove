class SwapAgreementsController < ApplicationController
  before_action :authenticate_user!
  before_action :set_swap_agreement, only: [:confirm, :update, :show, :done]
  before_action :authorize_participant!, only: [:confirm, :update, :show, :done]

  def confirm
    # Determine which acceptance to update
    if current_user.id == @swap_agreement.user1_id
      @swap_agreement.update(user1_acceptance: true)
    elsif current_user.id == @swap_agreement.user2_id
      @swap_agreement.update(user2_acceptance: true)
    end

    if @swap_agreement.errors.any?
      render json: { errors: @swap_agreement.errors.full_messages }, status: :unprocessable_entity
    else
      render json: { message: 'Exchange confirmed', user1_acceptance: @swap_agreement.user1_acceptance, user2_acceptance: @swap_agreement.user2_acceptance, status: @swap_agreement.status }
    end
  end

  # PATCH /swap_agreements/:id
  def update
    prev_status = @swap_agreement.status

    # Extract rating param (for updating the other user's rating) but do not persist it on swap_agreement
    rating_param = params.dig(:swap_agreement, :rating)&.to_f

    if @swap_agreement.update(swap_agreement_params)
      # If status moved to completed/closed, set closed_time if not present
      if prev_status != @swap_agreement.status && ['completed', 'closed'].include?(@swap_agreement.status)
        @swap_agreement.update_column(:closed_time, Time.current) if @swap_agreement.closed_time.blank?

        # If a rating was provided, apply it to the other user's aggregated rating
        if rating_param.present? && rating_param > 0
          other_user = current_user.id == @swap_agreement.user1_id ? @swap_agreement.user2 : @swap_agreement.user1
          if other_user
            swaps_count = other_user.swaps_count || 0
            new_rating = ((other_user.rating.to_f * swaps_count) + rating_param) / (swaps_count + 1)
            other_user.update(rating: new_rating, swaps_count: swaps_count + 1)
          end
        end
      end

      render json: @swap_agreement
    else
      render json: { errors: @swap_agreement.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # GET /swap_agreements/:id
  def show
    render json: @swap_agreement.as_json(
      include: {
        book1: { only: [:id, :title, :author, :condition, :image_url, :owner_id] },
        book2: { only: [:id, :title, :author, :condition, :image_url, :owner_id] },
        user1: { only: [:id, :name] },
        user2: { only: [:id, :name] }
      },
      methods: [:user1_closing_done, :user2_closing_done]
    )
  end

  # POST /swap_agreements/:id/done
  def done
    # Set this user's done flag
    if current_user.id == @swap_agreement.user1_id
      @swap_agreement.update(user1_closing_done: true)
    elsif current_user.id == @swap_agreement.user2_id
      @swap_agreement.update(user2_closing_done: true)
    end

    # Save review if provided
    if params.dig(:swap_agreement, :review).present?
      @swap_agreement.update(review: params[:swap_agreement][:review])
    end

    # If at least one user is done, mark status as 'completed' unless already closed
    if @swap_agreement.status != 'closed'
      if @swap_agreement.user1_closing_done || @swap_agreement.user2_closing_done
        if @swap_agreement.update(status: 'completed')
          # update both books status to reflect swap progress
          @swap_agreement.book1.update(status: 'completed') rescue nil
          @swap_agreement.book2.update(status: 'completed') rescue nil
        end
      end
    end

    # If both users are done, close the swap
    if @swap_agreement.user1_closing_done && @swap_agreement.user2_closing_done
      prev_status = @swap_agreement.status
      if @swap_agreement.update(status: 'closed', closed_time: Time.current)
        # mark both books as closed as well
        @swap_agreement.book1.update(status: 'closed') rescue nil
        @swap_agreement.book2.update(status: 'closed') rescue nil
      end

      # If a rating was provided in the request, apply it to the other user
      rating_param = params.dig(:swap_agreement, :rating)&.to_f
      if rating_param.present? && rating_param > 0
        other_user = current_user.id == @swap_agreement.user1_id ? @swap_agreement.user2 : @swap_agreement.user1
        if other_user
          swaps_count = other_user.swaps_count || 0
          new_rating = ((other_user.rating.to_f * swaps_count) + rating_param) / (swaps_count + 1)
          other_user.update(rating: new_rating, swaps_count: swaps_count + 1)
        end
      end
    end

    render json: @swap_agreement.as_json(methods: [:user1_closing_done, :user2_closing_done])
  end

  private

  def set_swap_agreement
    @swap_agreement = SwapAgreement.find(params[:id])
  end

  def authorize_participant!
    unless [@swap_agreement.user1_id, @swap_agreement.user2_id].include?(current_user.id)
      render json: { error: 'Unauthorized' }, status: :unauthorized
    end
  end

  def swap_agreement_params
    # rating is stored on the users table; accept only status and review for swap_agreement
    params.require(:swap_agreement).permit(:status, :review)
  end
end