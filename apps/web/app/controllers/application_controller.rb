class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  # allow_browser versions: :modern

  before_action :authenticate_account!

  helper_method :current_account, :account_signed_in?

  private

  def current_account
    @current_account ||= Account.find_by(id: session[:account_id]) if session[:account_id]
  end

  def account_signed_in?
    current_account.present?
  end

  def authenticate_account!
    # /up は認証対象外とする
    return if request.path == "/up"
    return if account_signed_in?

    redirect_to new_session_path, alert: "ログインが必要です。"
  end
end
