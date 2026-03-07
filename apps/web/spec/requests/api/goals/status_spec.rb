require 'rails_helper'

RSpec.describe "Api::Goals::Statuses", type: :request do
  let(:account) { Account.create!(username: 'testuser') }

  before do
    # ApplicationController での認証をスキップするようにスタブ
    allow_any_instance_of(ApplicationController).to receive(:authenticate_account!).and_return(true)
    # current_account をスタブ
    allow_any_instance_of(ApplicationController).to receive(:current_account).and_return(account)
  end

  describe "GET /api/goals/statuses" do
    it "Goalのステータスコードと表示名の一覧が返されること" do
      get "/api/goals/statuses", as: :json, headers: { "Host" => "localhost" }
      
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      
      expected_statuses = [
        { "code" => "IDEA", "display_name" => "構想段階" },
        { "code" => "PLANNING", "display_name" => "計画中" },
        { "code" => "IN_PROGRESS", "display_name" => "取り込み中" },
        { "code" => "PAUSED", "display_name" => "ペンディング" },
        { "code" => "ACHIEVED", "display_name" => "達成" },
        { "code" => "ABANDONED", "display_name" => "断念" }
      ]
      
      expect(json).to match_array(expected_statuses)
    end
  end
end
