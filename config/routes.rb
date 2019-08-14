Rails.application.routes.draw do
  # For details on the DSL available within this file, see http://guides.rubyonrails.org/routing.html
  get '/login', to: 'home#login'
  post '/login', to: 'home#associate'
  get '/logout', to: 'home#destroy_session'

  root 'home#login'
end
