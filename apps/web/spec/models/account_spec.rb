require 'rails_helper'

RSpec.describe Account, type: :model do
  let(:account) { Account.new(username: "test_account") }

  describe "バリデーション" do
    it "有効なアカウントであること" do
      expect(account).to be_valid
    end

    it "ユーザー名が255文字以内であること" do
      account.username = "a" * 255
      expect(account).to be_valid
      account.username = "a" * 256
      expect(account).not_to be_valid
    end
  end
end
