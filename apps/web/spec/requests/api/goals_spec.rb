require 'rails_helper'

RSpec.describe "Api::Goals", type: :request do
  let(:account) { Account.create!(username: 'testuser') }
  let(:account_login) { AccountLogin.create!(account: account, email: 'test@example.com', password: 'password', password_confirmation: 'password') }

  before do
    # ApplicationController での認証をスキップするようにスタブ
    allow_any_instance_of(ApplicationController).to receive(:authenticate_account!).and_return(true)
    # current_account をスタブ
    allow_any_instance_of(ApplicationController).to receive(:current_account).and_return(account)
  end

  describe "POST /api/goals" do
    let(:valid_attributes) {
      { goal: { title: '目標1', description: '説明1', status: 'IDEA' } }
    }

    it "新しい Goal が作成されること" do
      expect {
        post api_goals_path, params: valid_attributes, as: :json
      }.to change(Goal, :count).by(1)
      
      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['title']).to eq('目標1')
      expect(json['goal_no']).to eq(1)
    rescue => e
      puts "Response Status: #{response.status}"
      puts "Response Body: #{response.body}"
      raise e
    end

    it "2つ目の Goal を作成したとき goal_no がインクリメントされること" do
      post api_goals_path, params: valid_attributes, as: :json
      post api_goals_path, params: { goal: { title: '目標2', description: '説明2', status: 'PLANNING' } }, as: :json
      
      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['goal_no']).to eq(2)
    end

    it "不正なパラメータの場合は作成されないこと" do
      expect {
        post api_goals_path, params: { goal: { title: '', description: '', status: 'IDEA' } }, as: :json
      }.not_to change(Goal, :count)
      
      expect(response).to have_http_status(:unprocessable_entity)
      json = JSON.parse(response.body)
      expect(json['errors']).to be_present
    end
  end
end
