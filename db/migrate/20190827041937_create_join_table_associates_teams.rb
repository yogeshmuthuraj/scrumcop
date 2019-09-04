class CreateJoinTableAssociatesTeams < ActiveRecord::Migration[5.2]
  def change
    create_join_table :teams, :associates do |t|
      t.string :associate_id
      t.index [:team_id, :associate_id]
      t.index [:associate_id, :team_id]
    end
  end
end
