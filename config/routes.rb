Rails.application.routes.draw do
  # For details on the DSL available within this file, see http://guides.rubyonrails.org/routing.html
  root 'home#index'

  get '/logout', to: 'home#destroy_session'
  post '/login', to: 'home#associate'
  post '/teams/:id/edit', to: 'teams#update'

  resources :associates, only: [:index, :new, :create, :show] do
    get :thumbnail, on: :member
    post :search_associate, on: :member
  end

  resources :teams, only: [:index, :new, :create, :show, :update, :edit, :destroy] do
    post :add_associate, on: :member
    post :remove_associate, on: :member
  end
end
