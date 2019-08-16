source 'https://rubygems.org'
git_source(:github) { |repo| "https://github.com/#{repo}.git" }

ruby '2.4.1'

# gem 'bcrypt', '~> 3.1.7' # Use ActiveModel has_secure_password
# gem 'redis', '~> 4.0' # Use Redis adapter to run Action Cable in production
gem 'bootsnap', '>= 1.1.0', require: false # Reduces boot times through caching; required in config/boot.rb
gem 'bootstrap-sass', '~> 3.4.1'
gem 'haml-rails', '~> 1.0.0'
gem 'jbuilder', '~> 2.5' # Build JSON APIs with ease. Read more: https://github.com/rails/jbuilder
gem 'jquery-rails', '~> 4.3.1'
gem 'mini_racer', platforms: :ruby
gem 'net-ldap', '~> 0.15.0'
gem 'puma', '~> 3.11' # Use Puma as the app server
gem 'rails', '~> 5.2.3' # Bundle edge Rails instead: gem 'rails', github: 'rails/rails'
gem 'react-rails'
gem 'sass-rails', '~> 5.0' # Use SCSS for stylesheets
gem 'sassc-rails', '>= 2.1.0'
gem 'sprockets-rails', :require => 'sprockets/railtie'
gem 'sqlite3' # Use sqlite3 as the database for Active Record
gem 'turbolinks', '~> 5' # Turbolinks makes navigating your web application faster. Read more: https://github.com/turbolinks/turbolinks
gem 'uglifier', '>= 1.3.0' # Use Uglifier as compressor for JavaScript assets
gem 'urlcrypt', '~> 0.1.1', require: 'URLcrypt'
gem 'webpacker'

gem 'capistrano',         require: false
gem 'capistrano-rvm',     require: false
gem 'capistrano-rails',   require: false
gem 'capistrano-bundler', require: false
gem 'capistrano3-puma',   require: false

gem 'ed25519'
gem 'bcrypt_pbkdf'

group :development do
  # Access an interactive console on exception pages or by calling 'console' anywhere in the code.
  gem 'web-console', '>= 3.3.0'
  gem 'listen', '>= 3.0.5', '< 3.2'
  # Spring speeds up development by keeping your application running in the background. Read more: https://github.com/rails/spring
  gem 'spring-watcher-listen', '~> 2.0.0'
  gem 'spring'
end

group :production do
  gem 'mysql2', '~> 0.4.4'
end
