class AccountsController < ApplicationController
  before_action :authenticate_user!

  def show
    account = {
      current_trover_points: current_user.trover_points,
      total_transactions: current_user.transactions.count,
      total_spend_points: current_user.transactions.where("amount < 0").sum(:amount).abs,
      recent_transactions: current_user.transactions.order(created_at: :desc).limit(10).map do |t|
        {
          id: t.id,
          icon: t.icon_name,          # store icon name in Transaction model
          icon_color: t.icon_color,   # optional field
          title: t.title,
          subtitle: t.created_at.strftime("%b %d, %I:%M %p"),
          amount: t.amount,
          status: t.status
        }
      end
    }

    render json: account
  end

  private

  def current_user
    User.first # placeholder until auth is implemented
  end
end
