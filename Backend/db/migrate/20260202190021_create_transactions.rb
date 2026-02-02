class CreateTransactions < ActiveRecord::Migration[8.0]
  def change
    create_table :transactions do |t|
      t.references :user, null: false, foreign_key: true
      t.decimal :amount, null: false
      t.string :transaction_type
      t.string :status
      t.datetime :created

      t.timestamps
    end
  end
end
