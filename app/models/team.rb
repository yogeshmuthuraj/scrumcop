class Team < ApplicationRecord
  has_and_belongs_to_many :associates
  belongs_to :creator, class_name: 'Associate', foreign_key: :created_by

  validates :name, presence: true, uniqueness: { case_sensitive: false }
end
