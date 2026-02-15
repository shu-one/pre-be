class AccountLogin < ApplicationRecord
  has_secure_password

  belongs_to :account

  validates :email, presence: true, uniqueness: true, length: { maximum: 255 }, format: { with: URI::MailTo::EMAIL_REGEXP }
end
