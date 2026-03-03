require 'rails_helper'

RSpec.describe "Tops", type: :request do
  describe "GET /" do
    it "ログインしていない場合、ログイン画面（アカウント作成画面）にリダイレクトされること" do
      get "/"
      expect(response).to redirect_to(new_account_path)
    end
  end
end
