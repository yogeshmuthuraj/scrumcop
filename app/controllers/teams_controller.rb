class TeamsController < ApplicationController
  before_action :authorize

  def index
    @teams = Team.all.order('created_at desc')
  end

  def new
    @team = Team.new
  end

  def edit
    can_edit_team?

    @team = Team.find(params[:id])

    team_associates = @team.associates.map do |team_associate|
      team_associate.as_json.except('thumbnail')
    end

    render :edit, locals: { team_associates: team_associates }
  end

  def create
    @team = Team.new(team_params)
    @team.created_by = session[:associate_id].upcase
    @team.associates << Associate.find_by_id(session[:associate_id].upcase)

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

    team_associates = @team.associates.map do |team_associate|
      team_associate.as_json.except('thumbnail')
    end

    render :show, locals: { team_associates: team_associates }
  rescue ActiveRecord::RecordNotFound
    redirect_to teams_path
  end

  def update
    can_edit_team?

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
    can_edit_team?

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
    can_edit_team?

    @team = Team.find_by!(id: params[:id])
    associate_data = associate_service.associate(params[:associateId].upcase)

    existing_associate = Associate.find_by_id(params[:associateId].upcase)

    unless existing_associate
      ActiveRecord::Base.transaction do
        Associate.create!(
          id: associate_data[:associate_id].upcase,
          name: associate_data[:name],
          email: associate_data[:email],
          manager: associate_data[:manager],
          thumbnail: associate_data[:thumbnail]
        )

        @team.associates << Associate.find_by_id(associate_data[:associate_id].upcase)
      end
    else
      @team.associates << existing_associate
    end
  end

  def remove_associate
    can_edit_team?

    @team = Team.find_by!(id: params[:id])
    existing_associate = Associate.find_by_id(params[:associateId].upcase)

    @team.associates.delete(existing_associate)

    # if owner of the team is deleted -> make next person the owner
    if @team.created_by == params[:associateId].upcase
      if @team.associates.length == 0
        @team.destroy
      else
        @team.update!(created_by: @team.associates.last.id)
      end
    end
  end

  private

  def team_params
    params.permit(:name, :description)
  end
end
