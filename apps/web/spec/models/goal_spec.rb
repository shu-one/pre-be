require 'rails_helper'

RSpec.describe Goal, type: :model do
  describe 'バリデーション' do
    let(:account) { Account.create!(username: 'testuser') }

    it '有効な属性の場合は有効であること' do
      goal = Goal.new(
        account: account,
        goal_no: 1,
        title: 'テストタイトル',
        description: 'テスト説明',
        status: 'IDEA'
      )
      expect(goal).to be_valid
    end

    it 'タイトルがない場合は無効であること' do
      goal = Goal.new(title: nil)
      goal.valid?
      expect(goal.errors[:title]).to be_present
    end

    it 'ステータスが不正な値の場合はエラーになること' do
      expect {
        Goal.new(status: 'INVALID')
      }.to raise_error(ArgumentError)
    end

    it '同じアカウント内で goal_no が重複している場合は無効であること' do
      Goal.create!(
        account: account,
        goal_no: 1,
        title: 'タイトル1',
        description: '説明1',
        status: 'IDEA'
      )
      duplicate_goal = Goal.new(
        account: account,
        goal_no: 1,
        title: 'タイトル2',
        description: '説明2',
        status: 'PLANNING'
      )
      expect(duplicate_goal).not_to be_valid
    end
  end
end
