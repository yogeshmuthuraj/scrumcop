import React from 'react'
import PropTypes from 'prop-types'
import TeamMembers from './TeamMembers'

class ShowTeam extends React.Component {
  extractTeamMembers() {
    return (<TeamMembers />)
  }

  render() {
    return (
      <div class="row">
        <div class="col-sm-4">
          <h3>{this.props.team['name']}</h3>
          <h6>{this.props.team['description']}</h6>
          <h6>{`${this.props.owner_data.name} (owner)`}</h6>
          <br />
          {this.extractTeamMembers()}
        </div>
        {this.props.associate_data['associate_id'] === this.props.owner_data.id &&
          <a href="/teams/new" id="btn-create-team" className="btn btn-primary pull-right margin-bottom-20" type="submit">Edit Team</a>
        }
        <div class="col-sm-8">
          {this.extractTeamMembers()}
        </div>
      </div>
    );
  }
}

ShowTeam.propTypes = {
  greeting: PropTypes.string
};
export default ShowTeam
