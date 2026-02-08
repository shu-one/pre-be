class Account < ApplicationRecord
  validates :username, length: { maximum: 255 }
end
