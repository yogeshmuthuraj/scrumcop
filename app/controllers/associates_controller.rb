class AssociatesController < ApplicationController
  before_action :authorize

  def index
    @associates = Associate.all.order('created_at desc')
  end

  def thumbnail
    @associate = Associate.find(params[:id].downcase)
    send_data @associate.thumbnail, type: 'image/jpeg', disposition: 'inline', stream: 'true'
  end

  def show
    if associate_logged_in?
      render_associate_profile
    else
      render 'layouts/login'
    end
  end

  def search_associate
    render json: { associate_data: associate_service.associate(params[:id].strip.downcase).except(:thumbnail) }
  rescue StandardError => error
    render json: { error_message: "Search failed #{error}" }
  end
end
