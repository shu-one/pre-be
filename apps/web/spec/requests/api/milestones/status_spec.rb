require 'rails_helper'

RSpec.describe "Api::Milestones::Status", type: :request do
  let(:account) { Account.create!(username: 'testuser') }
  let(:goal) { account.goals.create!(goal_no: 1, title: '目標1', description: '説明1', status: 'PLANNING') }

  before do
    allow_any_instance_of(ApplicationController).to receive(:authenticate_account!).and_return(true)
    allow_any_instance_of(ApplicationController).to receive(:current_account).and_return(account)
  end

  describe "GET /api/milestones/status" do
    it "マイルストーンのステータス一覧が取得できること" do
      get api_milestones_status_index_path, as: :json
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      
      expected_status = [
        { 'code' => 'PLANNING', 'display_name' => '計画中' },
        { 'code' => 'IN_PROGRESS', 'display_name' => '取り込み中' },
        { 'code' => 'PAUSED', 'display_name' => 'ペンディング' },
        { 'code' => 'ACHIEVED' , 'display_name' => '達成' },
        { 'code' => 'ABANDONED', 'display_name' => '断念' }
      ]
      
      expect(json).to match_array(expected_status)
    end
  end
end
