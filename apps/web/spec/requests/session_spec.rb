require 'rails_helper'

RSpec.describe "Sessions", type: :request do
  describe "GET /new" do
    it "returns http success" do
      get "/session/new"
      expect(response).to have_http_status(:success)
    end
  end

  describe "POST /session" do
    let!(:account) { Account.create!(username: "testuser") }
    let!(:account_login) { AccountLogin.create!(email: "test@example.com", password: "password", account: account) }

    context "有効な資格情報の場合" do
      it "ログインに成功し、ルートパスにリダイレクトされること" do
        post "/session", params: { email: "test@example.com", password: "password" }
        expect(response).to redirect_to(root_path)
        expect(flash[:notice]).to eq "ログインしました。"
        expect(session[:account_id]).to eq account.id
      end
    end

    context "無効な資格情報の場合" do
      it "ログインに失敗し、ログインページが再描画されること" do
        post "/session", params: { email: "test@example.com", password: "wrong_password" }
        expect(response).to have_http_status(:unprocessable_entity)
        expect(flash[:alert]).to eq "メールアドレスまたはパスワードが正しくありません。"
        expect(session[:account_id]).to be_nil
      end
    end
  end

  describe "DELETE /session" do
    it "ログアウトし、ルートパスにリダイレクトされること" do
      delete "/session"
      expect(response).to redirect_to(new_session_path)
      expect(session[:account_id]).to be_nil
    end
  end

end
