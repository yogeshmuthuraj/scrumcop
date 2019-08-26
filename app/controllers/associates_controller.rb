class AssociatesController < ApplicationController
  before_action :authorize

  def show
    if associate_logged_in?
      render_associate_profile
    else
      render 'layouts/login'
    end
  end
end
