class HomeController < ApplicationController
  # Note: before_action :authorize is not enabled for this controller
  def index
    if associate_logged_in?
      render :template => 'associates/show', locals: { associate: session[:associate] }
    else
      render 'layouts/login'
    end
  end

  def destroy_session
    reset_session

    redirect_to root_path, flash: { success: 'Logged out successfully' }
  end

  def associate
    associate_id = params[:associate_id]
    password = params[:password]

    associate_logged_in = false
    if !associate_id.blank? && !password.blank?
      session[:associate_id] = associate_id.upcase

      # session with encrypted credentials, unavoidable at the moment
      session[:password] = PasswordEncryptor.encrypt(password)
      associate_logged_in = associate_service
    end

    if associate_logged_in
      set_associate

      render :template => 'associates/show', locals: { associate: session[:associate] }
    else
      redirect_to root_path, flash: { danger: 'Authentication Failure. Check your credentials and try again' }
    end
  end
end
