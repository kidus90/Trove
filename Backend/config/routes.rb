Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  # root "posts#index"

  # Sessions routes for login
  post 'login', to: 'sessions#create'
  delete 'logout', to: 'sessions#destroy'

  # Users routes for signup
  resources :users, only: [:create]
  get 'me', to: 'users#me'
  get 'my_swaps', to: 'users#my_swaps'
  get 'saved_books', to: 'users#saved_books'
  get 'chats', to: 'users#chats'
  get 'chatlists', to: 'chatlists#index'
  patch 'chatlists/:id/mark_read', to: 'chatlists#mark_read'

  # Swap agreements
  resources :swap_agreements, only: [:update, :show] do
    post 'confirm', on: :member
    post 'done', on: :member
  end

  # Messages
  resources :messages, only: [:index, :create], param: :swap_id

  # Books routes
  resources :books, only: [:index, :show, :create]
  get 'my_books', to: 'books#my_books'
  post 'books/:book_id/swap_action', to: 'books#swap_action'
  
  # Settings endpoints for user profile, password and email preferences
  patch 'settings/profile', to: 'settings#update_profile'
  patch 'settings/password', to: 'settings#update_password'
  patch 'settings/email_prefs', to: 'settings#update_email_prefs'

  # Transfers (points)
  post 'transfer', to: 'transactions#transfer'

  get '/account', to: redirect('/')
end
