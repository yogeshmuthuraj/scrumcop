class HomeController < ApplicationController
  def login
    if session[:associate_id]
      render :template => 'layouts/landing'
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

      p 'debugy'
      p session[:associate]

      render :template => 'layouts/assdata', locals: { associate: session[:associate] }
    else
      redirect_to root_path, flash: { danger: 'Authentication Failure. Check your credentials and try again' }
    end
  end
end
