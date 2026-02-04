class TransactionsController < ApplicationController
  before_action :authenticate_user!

  # POST /transfer
  def transfer
    recipient_email = params[:email].to_s.strip.downcase
    amount = params[:amount].to_f

    # Basic validation
    if recipient_email.blank? || amount <= 0
      render json: { errors: ['Invalid recipient or amount'] }, status: :unprocessable_entity
      return
    end

    recipient = User.find_by('lower(email) = ?', recipient_email)
    if recipient.nil?
      render json: { errors: ['Recipient not found'] }, status: :not_found
      return
    end

    sender = current_user

    if sender.id == recipient.id
      render json: { errors: ['Cannot transfer to yourself'] }, status: :unprocessable_entity
      return
    end

    if sender.points.to_f < amount
      render json: { errors: ['Insufficient points'] }, status: :unprocessable_entity
      return
    end

    # Wrap DB updates in a transaction
    begin
      ActiveRecord::Base.transaction do
        # Update balances
        sender.update!(points: sender.points - amount)
        recipient.update!(points: recipient.points + amount)

        # Record transactions
        Transaction.create!(
          user: sender,
          amount: -amount,
          transaction_type: :transfer,
          status: "Transfer to #{recipient.name}",
          created: Time.current
        )
        Transaction.create!(
          user: recipient,
          amount: amount,
          transaction_type: :transfer,
          status: "Received from #{sender.name}",
          created: Time.current
        )
      end

      render json: { success: true }, status: :ok
    rescue => e
      render json: { errors: [e.message] }, status: :unprocessable_entity
    end
  end
end