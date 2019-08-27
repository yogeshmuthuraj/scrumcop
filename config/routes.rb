Rails.application.routes.draw do
  # For details on the DSL available within this file, see http://guides.rubyonrails.org/routing.html
  root 'home#index'

  get '/logout', to: 'home#destroy_session'

  get '/teams', to: 'teams#index'
  get '/teams/new', to: 'teams#new'
  get '/associates', to: 'associates#index'

  post '/login', to: 'home#associate'
  post '/teams', to: 'teams#create'
end
