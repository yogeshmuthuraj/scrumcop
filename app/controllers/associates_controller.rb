class AssociatesController < ApplicationController
  before_action :authorize

  def show
    if associate_logged_in?
      render :template => 'associates/show', locals: { associate: session[:associate] }
    else
      render 'layouts/login'
    end
  end
end
