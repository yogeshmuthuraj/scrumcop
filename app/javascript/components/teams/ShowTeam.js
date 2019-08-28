import React from 'react'
import PropTypes from 'prop-types'
import TeamMembers from './TeamMembers'

class ShowTeam extends React.Component {
  extractTeamMembers() {
    return (<TeamMembers />)
  }

  render() {
    const teamId = this.props.team['id'];
    const editTeamBtnclassName = this.props.associate_data['associate_id'] === this.props.owner_data.id ? '' : 'invisible';

    return (
      <div>
        <a
          href={`/teams/${teamId}/edit`} id="btn-edit-team"
          className={`btn btn-primary pull-right margin-bottom-20 ${editTeamBtnclassName}`} type="submit"
        >
          Edit Team
        </a>
        <div className="row">
          <div className="col-sm-4">
            <h3>{this.props.team['name']}</h3>
            <h6>{this.props.team['description']}</h6>
            <h6>{`${this.props.owner_data.name} (owner)`}</h6>
            <br />
            {this.extractTeamMembers()}
          </div>
          <div className="col-sm-8">
            {this.extractTeamMembers()}
          </div>
        </div>
      </div>
    );
  }
}

ShowTeam.propTypes = {
  greeting: PropTypes.string
};
export default ShowTeam
