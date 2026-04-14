Rails.application.routes.draw do
  root to: "top#index"
  resources :accounts, only: [:new, :create]
  resources :session, only: [:new, :create]
  delete "/session", to: "session#destroy", as: :session_destroy

  namespace :api do
    resources :milestones, only: [] do
      collection do
        resources :status, only: [:index], module: :milestones, as: :milestones_status
      end
    end
    resources :goals, only: [:index, :show, :create, :update] do
      collection do
        scope module: :goals do
          resources :status, only: [:index]
        end
      end
      resources :milestones, only: [:index, :show, :create, :update, :destroy] do
        collection do
          post :generate
        end
      end
    end
  end

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # SPA
  get "*path", to: "top#index"
end
