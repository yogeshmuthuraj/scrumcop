class CreateTeams < ActiveRecord::Migration[5.2]
  def change
    create_table :teams do |t|
      t.string :name
      t.text :description
      t.string :created_by

      t.timestamps
    end
    add_index :teams, :name
  end
end
