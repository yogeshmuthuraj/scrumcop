class Associate < ApplicationRecord
  has_and_belongs_to_many :teams

  validates :name, :email, presence: true
end
