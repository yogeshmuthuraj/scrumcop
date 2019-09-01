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
    @team.created_by = session[:associate_id].downcase

    respond_to do |format|
      if @team.save!
        format.html { redirect_to team_path(@team.id), notice: 'Team successfully created' }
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
    @team.update!(
      name: params[:name],
      description: params[:description]
    )

    respond_to do |format|
      format.html { redirect_to team_path, notice: 'Team successfully updated' }
    end
  rescue Net::ReadTimeout, ActiveRecord::RecordInvalid, ActiveRecord::RecordNotSaved, ActiveRecord::RecordNotFound => error
    respond_to do |format|
      format.html { redirect_to edit_team_path, flash: { danger: error } }
    end
  end

  def destroy
    @team = Team.find_by!(id: params[:id])

    if @team.created_by == session[:associate_id]
      @team.destroy!
    else
      raise ActiveRecord::RecordNotDestroyed
    end

    respond_to do |format|
      format.html { redirect_to teams_path, notice: 'Team successfully deleted' }
    end
  rescue Net::ReadTimeout, ActiveRecord::RecordInvalid, ActiveRecord::RecordNotDestroyed, ActiveRecord::RecordNotFound => error
    respond_to do |format|
      format.html { redirect_to team_path, flash: { danger: error } }
    end
  end

  def add_associate
    p 'debugy in team'
    p params
    @team = Team.find_by!(id: params[:teamId])
    associate_data = associate_service.associate(params[:id].downcase)

    existing_associate = Associate.find_by_id(params[:id].downcase)

    unless existing_associate
      ActiveRecord::Base.transaction do
        Associate.create!(
          id: associate_data[:associate_id].downcase,
          name: associate_data[:name],
          email: associate_data[:email],
          manager: associate_data[:manager],
          thumbnail: associate_data[:thumbnail]
        )

        @team.associates << Associate.find_by_id(params[:id].downcase)
      end
    else
      @team.associates << existing_associate
    end
  # rescue
  end

  private

  def team_params
    params.permit(:name, :description)
  end
end
