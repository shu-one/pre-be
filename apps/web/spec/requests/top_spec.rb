require 'rails_helper'

RSpec.describe "Tops", type: :request do
  describe "GET /" do
    it "ログインしていない場合、ログイン画面にリダイレクトされること" do
      get "/"
      expect(response).to redirect_to(new_session_path)
    end
  end
end
