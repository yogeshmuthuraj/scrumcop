import React from 'react'
import PropTypes from 'prop-types'
import TeamMembers from './TeamMembers'

class ShowTeam extends React.Component {
  extractTeamMembers(associates) {
    const canEdit = this.props.associate_data['associate_id'].toUpperCase() == this.props.owner_id ? true : false;

    return (
      <TeamMembers
        associates={associates}
        canEdit={canEdit}
        teamId={this.props.team['id']}
      />
    )
  }

  render() {
    const teamId = this.props.team['id'];
    const associates = this.props.associates;
    const editTeamBtnclassName = this.props.associate_data['associate_id'].toUpperCase() == this.props.owner_id ? '' : 'invisible';

    return (
      <div>
        <a
          href={`/teams/${teamId}/edit`} id="btn-edit-team"
          className={`btn btn-primary pull-right margin-bottom-20 ${editTeamBtnclassName}`} type="submit"
        >
          Edit Team Details
        </a>
        <div className="row">
          <div className="col-sm-5">
            <h3>{this.props.team['name']}</h3>
            <h5>{this.props.team['description']}</h5>
            <h5>{`${this.props.owner_name} (owner)`}</h5>
            <br />
            {this.extractTeamMembers(associates)}
          </div>
          <div className="col-sm-7">
            'Chart'
          </div>
        </div>
      </div>
    );
  }
}

export default ShowTeam;
