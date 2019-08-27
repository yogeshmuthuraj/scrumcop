class AssociatesController < ApplicationController
  before_action :authorize

  def index
    @associates = Associate.all.order('created_at desc')
  end

  def show
    if associate_logged_in?
      render_associate_profile
    else
      render 'layouts/login'
    end
  end


end
