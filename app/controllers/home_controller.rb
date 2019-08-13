class HomeController < ActionController::Base
  def home
    render :template => 'layouts/landing'
  end
end
