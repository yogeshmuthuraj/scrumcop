class AssociatesController < ApplicationController
  before_action :authorize

  def index
    @associates = Associate.all.order('created_at desc')
  end

  def thumbnail
    @associate = Associate.find(params[:id].upcase)
    send_data @associate.thumbnail, type: 'image/jpeg', disposition: 'inline', stream: 'true'
  end

  def show
    @associate = Associate.find(params[:id].upcase)

    formatted_associate = @associate.as_json.except('thumbnail')
    formatted_associate['associate_id'] = formatted_associate.delete('id')

    render :show, locals: { associate_data: formatted_associate, associate_teams: @associate.teams }
  end

  def search_associate
    render json: { associate_data: associate_service.associate(params[:id].strip.upcase).except(:thumbnail) }
  rescue StandardError => error
    render json: { error_message: "Search failed #{error}" }
  end
end
