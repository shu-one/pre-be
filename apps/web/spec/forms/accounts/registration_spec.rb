require 'rails_helper'

RSpec.describe 'AccountRegistrationForm', type: :model do
  let(:valid_attributes) do
    {
      email: 'test@example.com',
      password: 'password123',
      password_confirmation: 'password123',
      name: 'テスト太郎'
    }
  end

  describe 'バリデーション' do
    it '有効な属性値の場合は有効であること' do
      form = Accounts::RegistrationForm.new(valid_attributes)
      expect(form).to be_valid
    end

    describe 'メールアドレス' do
      it '必須であること' do
        form = Accounts::RegistrationForm.new(valid_attributes.merge(email: ''))
        expect(form).to be_invalid
        expect(form.errors[:email]).to include('メールアドレスは必須です')
      end

      it '255文字以下であること' do
        form = Accounts::RegistrationForm.new(valid_attributes.merge(email: 'a' * 243 + '@example.com'))
        expect(form).to be_valid

        form = Accounts::RegistrationForm.new(valid_attributes.merge(email: 'a' * 244 + '@example.com'))
        expect(form).to be_invalid
        expect(form.errors[:email]).to include('メールアドレスは255文字以下にしてください。')
      end

      it '正しい形式であること' do
        form = Accounts::RegistrationForm.new(valid_attributes.merge(email: 'invalid_email'))
        expect(form).to be_invalid
        expect(form.errors[:email]).to include('メールアドレスを入力してください。')
      end
    end

    describe 'パスワード' do
      it '必須であること' do
        form = Accounts::RegistrationForm.new(valid_attributes.merge(password: ''))
        expect(form).to be_invalid
        expect(form.errors[:password]).to include('パスワードは必須です')
      end

      it '8文字以上であること' do
        form = Accounts::RegistrationForm.new(valid_attributes.merge(password: '1234567', password_confirmation: '1234567'))
        expect(form).to be_invalid
        expect(form.errors[:password]).to include('パスワードは8文字以上にしてください。')
      end

      it '確認用パスワードと一致すること' do
        form = Accounts::RegistrationForm.new(valid_attributes.merge(password_confirmation: 'mismatch'))
        expect(form).to be_invalid
        expect(form.errors[:password]).to include('パスワードが一致しません。')
      end
    end

    describe '名前' do
      it '必須であること' do
        form = Accounts::RegistrationForm.new(valid_attributes.merge(name: ''))
        expect(form).to be_invalid
        expect(form.errors[:name]).to include('名前は必須です')
      end

      it '255文字以下であること' do
        form = Accounts::RegistrationForm.new(valid_attributes.merge(name: 'あ' * 255))
        expect(form).to be_valid

        form = Accounts::RegistrationForm.new(valid_attributes.merge(name: 'あ' * 256))
        expect(form).to be_invalid
        expect(form.errors[:name]).to include('名前は255文字以下にしてください。')
      end
    end
  end
end
