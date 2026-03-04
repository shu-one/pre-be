module Accounts
  class RegistrationForm
    include ActiveModel::Model
    include ActiveModel::Attributes

    attr_reader :account

    attribute :email, :string
    attribute :password, :string
    attribute :password_confirmation, :string
    attribute :name, :string

    validates :email,
              presence: { message: "メールアドレスは必須です" },
              length: { maximum: 255, message: "メールアドレスは255文字以下にしてください。" },
              format: { with: URI::MailTo::EMAIL_REGEXP, message: "メールアドレスを入力してください。" }
    validates :password,
              presence: { message: "パスワードは必須です" },
              confirmation: true,
              length: { minimum: 8, message: "パスワードは8文字以上にしてください。" }
    validate :passwords_match?
    validates :name,
              presence: { message: "名前は必須です" },
              length: { maximum: 255, message: "名前は255文字以下にしてください。" }

    def save
      @account = Account.new(username: name, account_login: @account_login)
      unless @account.save
        Rails.logger.warn "Account registration failed: #{@account.errors.full_messages}"
        return false
      end

      @account_login = AccountLogin.new(email: email, password: password, account_id: @account.id)
      @account_login.save

      if @account_login.errors.any?
        Rails.logger.warn "Account Login registration failed: #{@account_login.errors.full_messages}"
        false
      end

      @account
    end

    private

    def passwords_match?
      return if password == password_confirmation
      errors.add(:password, :confirmation, message: "パスワードが一致しません。")
    end
  end
end
