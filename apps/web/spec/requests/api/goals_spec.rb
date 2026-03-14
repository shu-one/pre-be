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
      post api_goals_path, params: valid_attributes, as: :json, headers: { "Host" => "localhost" }
      post api_goals_path, params: { goal: { title: '目標2', description: '説明2', status: 'PLANNING' } }, as: :json
      
      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['goal_no']).to eq(2)
    end

    it "不正なパラメータの場合は作成されないこと" do
      expect {
        post api_goals_path, params: { goal: { title: '', description: '', status: 'IDEA' } }, as: :json, headers: { "Host" => "localhost" }
      }.not_to change(Goal, :count)
      
      expect(response).to have_http_status(:unprocessable_entity)
      json = JSON.parse(response.body)
      expect(json['errors']).to be_present
    rescue => e
      puts "Response Status: #{response.status}"
      puts "Response Body: #{response.body}"
      raise e
    end
  end

  describe "GET /api/goals" do
    before do
      current_account.goals.create!(goal_no: 1, title: '目標1', description: '説明1', status: 'IDEA')
      current_account.goals.create!(goal_no: 2, title: '目標2', description: '説明2', status: 'PLANNING')
      current_account.goals.create!(goal_no: 3, title: '目標3', description: '説明3', status: 'IDEA')
    end

    let(:current_account) { account }

    it "すべてのアカウントの目標が取得できること" do
      get api_goals_path, as: :json, headers: { "Host" => "localhost" }
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.size).to eq(3)
    end

    it "status で絞り込みができること" do
      get api_goals_path, params: { status: 'IDEA' }, as: :json, headers: { "Host" => "localhost" }
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.size).to eq(2)
      expect(json.all? { |g| g['status'] == 'IDEA' }).to be_truthy
    end

    it "別の status で絞り込みができること" do
      get api_goals_path, params: { status: 'PLANNING' }, as: :json, headers: { "Host" => "localhost" }
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.size).to eq(1)
      expect(json.first['status'] == 'PLANNING').to be_truthy
    end

    it "複数 status で絞り込みができること" do
      get api_goals_path, params: { status: ['IDEA', 'PLANNING'] }, as: :json, headers: { "Host" => "localhost" }
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.size).to eq(3) # IDEA(2) + PLANNING(1)
      expect(json.all? { |g| ['IDEA', 'PLANNING'].include?(g['status']) }).to be_truthy
    end

    it "カンマ区切りの status で絞り込みができること" do
      get api_goals_path, params: { status: 'IDEA,PLANNING' }, as: :json, headers: { "Host" => "localhost" }
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.size).to eq(3) # IDEA(2) + PLANNING(1)
      expect(json.all? { |g| ['IDEA', 'PLANNING'].include?(g['status']) }).to be_truthy
    end

    it "該当する目標がない場合は空の配列が返ること" do
      get api_goals_path, params: { status: 'ACHIEVED' }, as: :json, headers: { "Host" => "localhost" }
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json).to be_empty
    end
  end

  describe "GET /api/goals/:id" do
    let(:my_goal) { account.goals.create!(goal_no: 1, title: '自分の目標', description: '説明1', status: 'IDEA') }
    let(:other_account) { Account.create!(username: 'otheruser') }
    let(:other_goal) { other_account.goals.create!(goal_no: 1, title: '他人の目標', description: '説明2', status: 'IDEA') }

    it "自分の目標が取得できること" do
      get api_goal_path(my_goal.goal_no), as: :json
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json['id']).to eq(my_goal.id)
      expect(json['title']).to eq('自分の目標')
    end
  end

  describe "PATCH /api/goals/:id" do
    let(:goal) { account.goals.create!(goal_no: 1, title: '元々のタイトル', description: '元々の説明', status: 'IDEA') }

    it "タイトルのみ更新できること" do
      patch api_goal_path(goal.goal_no), params: { goal: { title: '新しいタイトル' } }, as: :json
      expect(response).to have_http_status(:ok)
      
      json = JSON.parse(response.body)
      expect(json['title']).to eq('新しいタイトル')
      expect(json['description']).to eq('元々の説明')
      expect(json['status']).to eq('IDEA')
    end

    it "説明のみ更新できること" do
      patch api_goal_path(goal.goal_no), params: { goal: { description: '新しい説明' } }, as: :json
      expect(response).to have_http_status(:ok)
      
      json = JSON.parse(response.body)
      expect(json['title']).to eq('元々のタイトル')
      expect(json['description']).to eq('新しい説明')
      expect(json['status']).to eq('IDEA')
    end

    it "ステータスのみ更新できること" do
      patch api_goal_path(goal.goal_no), params: { goal: { status: 'PLANNING' } }, as: :json
      expect(response).to have_http_status(:ok)
      
      json = JSON.parse(response.body)
      expect(json['title']).to eq('元々のタイトル')
      expect(json['description']).to eq('元々の説明')
      expect(json['status']).to eq('PLANNING')
    end

    it "goalキーがなくてもエラーにならないこと" do
      patch api_goal_path(goal.goal_no), params: { title: '新しいタイトル' }, as: :json
      expect(response).to have_http_status(:ok)
      
      json = JSON.parse(response.body)
      expect(json['title']).to eq('新しいタイトル')
    end
  end
end
