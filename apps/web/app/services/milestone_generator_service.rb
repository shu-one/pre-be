class MilestoneGeneratorService
  def initialize(goal)
    @goal = goal
    @account = goal.account
    @client = OpenAI::Client.new(access_token: ENV.fetch('OPENAI_ACCESS_TOKEN'))
  end

  def generate
    user_context = build_user_context
    prompt = <<~PROMPT
      あなたは有能なプロジェクトマネージャーです。
      ユーザーの過去の達成状況を考慮して、最適なマイルストーンを提案してください。

      【ユーザーの達成状況】
      #{user_context}

      【今回の目標】
      目標タイトル: #{@goal.title}
      目標の説明: #{@goal.description}

      【依頼】
      この目標を達成するために必要な「マイルストーン」を3つから5つ程度提案してください。
      ユーザーの過去の傾向（目標達成率やマイルストーンの完了状況）を踏まえ、
      達成しやすい粒度や、ユーザーに合ったアドバイスを込めた説明にしてください。

      回答は以下のJSON形式で返してください。余計な説明は不要です。
      [
        {
          "title": "マイルストーンのタイトル",
          "description": "マイルストーンの詳細な説明"
        }
      ]
    PROMPT

    response = @client.chat(
      parameters: {
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        response_format: { type: "json_object" }
      }
    )

    content = response.dig("choices", 0, "message", "content")
    parsed = JSON.parse(content)
    
    # JSONが配列を直接返さない場合（"milestones": [...] のような場合）のケア
    if parsed.is_a?(Hash) && parsed.key?("milestones")
      parsed["milestones"]
    elsif parsed.is_a?(Array)
      parsed
    else
      # その他のケース
      parsed.values.find { |v| v.is_a?(Array) } || []
    end
  rescue StandardError => e
    Rails.logger.error "Milestone generation failed: #{e.message}"
    []
  end

  private

  def build_user_context
    total_goals = @account.goals.count
    achieved_goals = @account.goals.where(status: :ACHIEVED).count
    
    all_milestones = Milestone.where(goals_id: @account.goals.pluck(:id))
    total_milestones = all_milestones.count
    achieved_milestones = all_milestones.where(status: :ACHIEVED).count

    # 直近の目標達成状況
    recent_goals = @account.goals.order(created_at: :desc).limit(5)
    recent_goals_info = recent_goals.map do |g|
      "- #{g.title} (ステータス: #{g.status})"
    end.join("\n")

    <<~CONTEXT
      - 全目標数: #{total_goals}
      - 達成済み目標数: #{achieved_goals}
      - 全マイルストーン数: #{total_milestones}
      - 達成済みマイルストーン数: #{achieved_milestones}
      - 直近の目標状況:
      #{recent_goals_info}
    CONTEXT
  end
end
