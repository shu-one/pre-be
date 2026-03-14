require 'rails_helper'

RSpec.describe "Api::Milestones", type: :request do
  let(:account) { Account.create!(username: 'testuser') }
  let(:goal) { account.goals.create!(goal_no: 1, title: '目標1', description: '説明1', status: 'IDEA') }

  before do
    allow_any_instance_of(ApplicationController).to receive(:authenticate_account!).and_return(true)
    allow_any_instance_of(ApplicationController).to receive(:current_account).and_return(account)
  end

  describe "GET /api/goals/:goal_id/milestones" do
    before do
      goal.milestones.create!(milestone_no: 1, title: 'MS1', description: 'DESC1', status: 'PLANNING')
      goal.milestones.create!(milestone_no: 2, title: 'MS2', description: 'DESC2', status: 'IN_PROGRESS')
    end

    it "特定のゴールのマイルストーン一覧が取得できること" do
      get api_goal_milestones_path(goal.goal_no), as: :json
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.size).to eq(2)
      expect(json.map { |m| m['milestone_no'] }).to contain_exactly(1, 2)
    end

    it "ステータスで絞り込みができること" do
      get api_goal_milestones_path(goal.goal_no), params: { status: 'PLANNING' }, as: :json
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.size).to eq(1)
      expect(json.first['status']).to eq('PLANNING')
    end
  end

  describe "POST /api/goals/:goal_id/milestones" do
    let(:valid_attributes) { { milestone: { title: '新規MS', description: '新規説明', status: 'PLANNING' } } }

  it "新しいマイルストーンが作成されること" do
      expect {
        post api_goal_milestones_path(goal.goal_no), params: valid_attributes, as: :json
      }.to change(Milestone, :count).by(1)

      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['title']).to eq('新規MS')
      expect(json['milestone_no']).to eq(1)
    end

    it "2つ目のマイルストーンを作成したとき milestone_no がインクリメントされること" do
      goal.milestones.create!(milestone_no: 1, title: 'MS1', description: 'DESC1', status: 'PLANNING')
      post api_goal_milestones_path(goal.goal_no), params: valid_attributes, as: :json
      
      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['milestone_no']).to eq(2)
    end
  end

  describe "GET /api/goals/:goal_id/milestones/:id" do
    let(:milestone) { goal.milestones.create!(milestone_no: 1, title: 'MS1', description: 'DESC1', status: 'PLANNING') }

    it "特定のマイルストーンが取得できること" do
      get api_goal_milestone_path(goal.goal_no, milestone.milestone_no), as: :json
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json['milestone_no']).to eq(1)
      expect(json['title']).to eq('MS1')
    end
  end

  describe "PATCH /api/goals/:goal_id/milestones/:id" do
    let(:milestone) { goal.milestones.create!(milestone_no: 1, title: '旧MS', description: '旧説明', status: 'PLANNING') }

    it "マイルストーンを更新できること" do
      patch api_goal_milestone_path(goal.goal_no, milestone.milestone_no), params: { milestone: { title: '新MS' } }, as: :json
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json['title']).to eq('新MS')
    end
  end

  describe "DELETE /api/goals/:goal_id/milestones/:id" do
    let!(:milestone) { goal.milestones.create!(milestone_no: 1, title: 'MS1', description: 'DESC1', status: 'PLANNING') }

    it "マイルストーンを削除できること" do
      expect {
        delete api_goal_milestone_path(goal.goal_no, milestone.milestone_no), as: :json
      }.to change(Milestone, :count).by(-1)
      expect(response).to have_http_status(:no_content)
    end
  end
end
