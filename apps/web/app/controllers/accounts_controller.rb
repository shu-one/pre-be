class AccountsController < ApplicationController
  skip_before_action :authenticate_account!, only: %i[new create]

  def new
    @account = Account.new
    @account.build_account_login
  end

  def create
    @account_registration_form = Accounts::RegistrationForm.new(account_params)
    unless @account_registration_form.valid?
      return render :new, status: :unprocessable_entity
    end

    if @account_registration_form.save
      session[:account_id] = @account_registration_form.account.id
      redirect_to root_path, notice: "アカウントを登録しました"
    else
      render :new, status: :unprocessable_entity
    end
  end

  private

  def account_params
    params.require(:account).permit(
      :email,
      :password,
      :password_confirmation,
      :name,
    )
  end
end
