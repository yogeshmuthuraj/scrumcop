Rails.application.routes.draw do
  # For details on the DSL available within this file, see http://guides.rubyonrails.org/routing.html
  root 'home#login'

  get '/login', to: 'home#login'
  get '/logout', to: 'home#destroy_session'

  get '/teams', to: 'teams#index'
  get '/associates', to: 'associates#index'

  post '/login', to: 'home#associate'



end
