class Account < ApplicationRecord
  has_one :account_login
  accepts_nested_attributes_for :account_login

  validates :username, presence: true, uniqueness: true, length: { maximum: 255 }
end
