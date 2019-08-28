class TeamsController < ApplicationController
  before_action :authorize

  def index
    @teams = Team.all.order('created_at desc')
  end

  def new
    @team = Team.new
  end

  def edit
    @team = Team.find(params[:id])

    render :edit
  end

  def create
    @team = Team.new(team_params)
    @team.created_by = session[:associate_id]

    respond_to do |format|
      if @team.save
        format.html { redirect_to teams_path, notice: 'Team successfully created' }
      else
        format.html { render :new }
      end
    end
  end

  def show
    @team = Team.find(params[:id])

    render :show
  end

  def update
    @team = Team.find_by!(id: params[:id])

    respond_to do |format|
      @team.update!(
        name: params[:name],
        description: params[:description]
      )
      format.html { redirect_to team_path, notice: 'Team successfully updated' }
    end
  rescue Net::ReadTimeout, ActiveRecord::RecordInvalid, ActiveRecord::RecordNotSaved, ActiveRecord::RecordNotFound => error
    respond_to do |format|
      format.html { redirect_to edit_team_path, flash: { danger: error } }
    end
  end

  private

  def team_params
    params.permit(:name, :description)
  end
end
