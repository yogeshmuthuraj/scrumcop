class CreateAssociates < ActiveRecord::Migration[5.2]
  def change
    create_table :associates, id: false do |t|
      t.string :id, primary_key: true
      t.string :name
      t.string :email
      t.string :manager
      t.binary :thumbnail, limit: 100.kilobytes

      t.timestamps
    end
  end
end
