require 'rails_helper'

RSpec.describe "Api::Milestones Generation", type: :request do
  let(:account) { Account.create!(username: 'testuser') }
  let(:goal) { account.goals.create!(goal_no: 1, title: '目標1', description: '説明1', status: 'IDEA') }

  before do
    allow_any_instance_of(ApplicationController).to receive(:authenticate_account!).and_return(true)
    allow_any_instance_of(ApplicationController).to receive(:current_account).and_return(account)
    ENV['OPENAI_ACCESS_TOKEN'] = 'fake_token'
  end

  describe "POST /api/goals/:goal_id/milestones/generate" do
    let(:mock_openai_response) do
      {
        "choices" => [
          {
            "message" => {
              "content" => [
                { "title" => "Generated MS 1", "description" => "Desc 1" },
                { "title" => "Generated MS 2", "description" => "Desc 2" }
              ].to_json
            }
          }
        ]
      }
    end

    before do
      allow_any_instance_of(OpenAI::Client).to receive(:chat).and_return(mock_openai_response)
    end

    it "AIによってマイルストーンが自動生成され、保存されること" do
      # OpenAI::Client#chat が呼ばれる際に、プロンプトにユーザーの達成状況が含まれていることを検証
      expect_any_instance_of(OpenAI::Client).to receive(:chat).with(
        hash_including(
          parameters: hash_including(
            messages: array_including(
              hash_including(
                role: "user",
                content: a_string_including("【ユーザーの達成状況】")
              )
            )
          )
        )
      ).and_return(mock_openai_response)

      expect {
        post generate_api_goal_milestones_path(goal.goal_no), as: :json
      }.to change(Milestone, :count).by(2)

      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json.size).to eq(2)
      expect(json[0]['title']).to eq('Generated MS 1')
      expect(json[0]['milestone_no']).to eq(1)
      expect(json[1]['title']).to eq('Generated MS 2')
      expect(json[1]['milestone_no']).to eq(2)
    end

    context "既にマイルストーンが存在する場合" do
      before do
        goal.milestones.create!(milestone_no: 1, title: 'Existing MS', description: 'Desc', status: 'PLANNING')
      end

      it "既存のmilestone_noに続く番号で生成されること" do
        post generate_api_goal_milestones_path(goal.goal_no), as: :json
        expect(response).to have_http_status(:created)
        json = JSON.parse(response.body)
        expect(json[0]['milestone_no']).to eq(2)
        expect(json[1]['milestone_no']).to eq(3)
      end
    end

    context "OpenAI APIがエラーを返す場合" do
      before do
        allow_any_instance_of(OpenAI::Client).to receive(:chat).and_raise(StandardError.new("API Error"))
      end

      it "503エラー（Service Unavailable）が返ること" do
        post generate_api_goal_milestones_path(goal.goal_no), as: :json
        expect(response).to have_http_status(:service_unavailable)
      end
    end
  end
end
