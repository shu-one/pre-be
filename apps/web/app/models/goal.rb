class Goal < ApplicationRecord
  belongs_to :account
  has_many :milestones, foreign_key: :goals_id, dependent: :destroy

  enum :status, {
    IDEA: 'IDEA',
    PLANNING: 'PLANNING',
    IN_PROGRESS: 'IN_PROGRESS',
    PAUSED: 'PAUSED',
    ACHIEVED: 'ACHIEVED',
    ABANDONED: 'ABANDONED'
  }

  def self.status_options
    {
      IDEA: '構想段階',
      PLANNING: '計画中',
      IN_PROGRESS: '取り込み中',
      PAUSED: 'ペンディング',
      ACHIEVED: '達成',
      ABANDONED: '断念'
    }.map { |code, name| { code: code.to_s, display_name: name } }
  end

  validates :title, presence: true, length: { maximum: 255 }
  validates :description, presence: true, length: { maximum: 2048 }
  validates :status, presence: true
  validates :goal_no, presence: true, uniqueness: { scope: :account_id }
end
