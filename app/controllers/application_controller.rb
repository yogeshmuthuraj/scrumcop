class ApplicationController < ActionController::Base
  # Prevent CSRF attacks by raising an exception.
  # For APIs, you may want to use :null_session instead.
  protect_from_forgery with: :exception

  rescue_from AssociateService::LDAPAuthenticationFailure do |_error|
    rescue_from_authentication_errors 'Login failed, check your credentials and try again'
  end

  rescue_from PasswordEncryptor::EncryptError do |_error|
    rescue_from_authentication_errors 'Login failed, check your credentials and try again'
  end

  rescue_from PasswordEncryptor::DecryptError do |_error|
    rescue_from_authentication_errors 'Login failed, check your credentials and try again'
  end

  rescue_from OpenSSL::Cipher::CipherError do |_error|
    rescue_from_authentication_errors 'Invalid token, Session Expired'
  end

  rescue_from ActionController::InvalidAuthenticityToken do |_error|
    rescue_from_authentication_errors 'Invalid token, Session Expired'
  end

  def authorize
    redirect_to root_path, flash: { danger: 'Authorization Failure' } unless session[:associate_id]
  end

  def can_edit_team?
    redirect_to root_path, flash: { danger: 'Authorization Failure' } unless session[:associate_id]
  end

  def associate_service
    @associate_service ||= AssociateService.new(session[:associate_id], PasswordEncryptor.decrypt(session[:password]))
  end

  def associate_logged_in?
    session[:associate]
  end

  def render_associate_profile
    @associate = Associate.find(session[:associate].as_json['associate_id'].upcase)

    render :template => 'associates/show', locals: { associate_data: session[:associate], associate_teams: @associate.teams }
  end

  unless Rails.application.config.consider_all_requests_local
    rescue_from ActionController::RoutingError, with: -> { render_404  }
  end

  def render_404
    respond_to do |format|
      format.html { render template: 'errors/not_found', status: 404 }
      format.all { render nothing: true, status: 404 }
    end
  end

  private

  def rescue_from_authentication_errors(message)
    reset_session

    redirect_to root_path, flash: { danger: message }
  end

  def set_associate
    session[:associate] = associate_by_lookup
  end

  # lookup for existing associate
  def associate_by_lookup
    existing_associate = Associate.find_by_id(session[:associate_id].upcase)

    if existing_associate
      associate_data = { associate_id: existing_associate.id }
      associate_data[:email] = existing_associate.email
      associate_data[:name] = existing_associate.name
      associate_data[:manager] = existing_associate.manager

      associate_data
    else
      service_data = associate_service.associate

      Associate.create!(
        id: service_data[:associate_id].upcase,
        name: service_data[:name],
        email: service_data[:email],
        manager: service_data[:manager],
        thumbnail: service_data[:thumbnail]
      )

      service_data.except(:thumbnail)
    end
  end
end
