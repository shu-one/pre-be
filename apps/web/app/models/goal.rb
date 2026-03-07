class Goal < ApplicationRecord
  belongs_to :account

  enum :status, {
    IDEA: 'IDEA',
    PLANNING: 'PLANNING',
    IN_PROGRESS: 'IN_PROGRESS',
    PAUSED: 'PAUSED',
    ACHIEVED: 'ACHIEVED',
    ABANDONED: 'ABANDONED'
  }

  validates :title, presence: true, length: { maximum: 255 }
  validates :description, presence: true, length: { maximum: 2048 }
  validates :status, presence: true
  validates :goal_no, presence: true, uniqueness: { scope: :account_id }
end
