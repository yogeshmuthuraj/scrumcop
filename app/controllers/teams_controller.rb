class TeamsController < ApplicationController
  before_action :authorize

  def index
    @teams = Team.all.order('created_at desc')
  end

  def new
    @team = Team.new
  end

  def edit
    p ' debugy'
    p params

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

  private

  def team_params
    params.permit(:name, :description)
  end
end
