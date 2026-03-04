require 'rails_helper'

RSpec.describe "Accounts", type: :request do
  describe "GET /up" do
    it "returns http success" do
      get "/up"
      expect(response).to have_http_status(:success)
    end
  end

  describe "GET /new" do
    it "returns http success" do
      get "/accounts/new"
      expect(response).to have_http_status(:success)
    end
  end

  describe "POST /accounts" do
    let(:valid_params) do
      {
        account: {
          email: "test@example.com",
          password: "password123",
          password_confirmation: "password123",
          name: "testuser",
        }
      }
    end

    let(:invalid_params) do
      {
        account: {
          email: "invalid-email",
          password: "pass",
          password_confirmation: "mismatch",
          name: "testuser",
        }
      }
    end

    context "有効なパラメータの場合" do
      it "新しいアカウントが作成されること" do
        expect {
          post "/accounts", params: valid_params
        }.to change(Account, :count).by(1)
                                    .and change(AccountLogin, :count).by(1)
      end

      it "root_pathへリダイレクトされること" do
        post "/accounts", params: valid_params
        expect(response).to redirect_to(root_path)
      end

      it "セッションにアカウントIDが保存されること" do
        post "/accounts", params: valid_params
        account = Account.last
        if account
          expect(session[:account_id]).to eq account.id
        else
          raise "Account not created"
        end
      end

      it "パスワードが暗号化されていること" do
        post "/accounts", params: valid_params
        account_login = AccountLogin.last
        if account_login
          expect(account_login.password_digest).not_to eq "password123"
          expect(account_login.authenticate("password123")).to be_truthy
        else
          raise "AccountLogin not created"
        end
      end
    end

    context "無効なパラメータの場合" do
      it "新しいアカウントが作成されないこと" do
        expect {
          post "/accounts", params: invalid_params
        }.not_to change(Account, :count)
      end

      it "newテンプレートがレンダリングされること" do
        post "/accounts", params: invalid_params
        expect(response).to have_http_status(:unprocessable_entity)
      end
    end
  end
end
