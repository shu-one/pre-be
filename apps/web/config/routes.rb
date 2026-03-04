Rails.application.routes.draw do
  root to: "top#index"
  resources :accounts, only: [:new, :create]
  resources :session, only: [:new, :create]
  delete "/session", to: "session#destroy", as: :session_destroy

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check
end
