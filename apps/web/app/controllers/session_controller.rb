class SessionController < ApplicationController
  skip_before_action :authenticate_account!, only: [:new, :create]

  def new
  end

  def create
    account_login = AccountLogin.find_by(email: params[:email])

    if account_login && account_login.authenticate(params[:password])
      session[:account_id] = account_login.account_id
      redirect_to root_path, notice: "ログインしました。"
    else
      flash.now[:alert] = "メールアドレスまたはパスワードが正しくありません。"
      render :new, status: :unprocessable_entity
    end
  end

  def destroy
    reset_session
    redirect_to :new, notice: "ログアウトしました。"
  end
end
