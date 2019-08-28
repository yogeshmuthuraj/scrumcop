import React from 'react'
import PropTypes from 'prop-types'
import TeamMembers from './TeamMembers'

class EditTeam extends React.Component {
  extractTeamMembers() {
    return (<TeamMembers canEdit />)
  }

  goBack(event) {
    event.preventDefault();

    window.history.back();
  }

  deleteTeam(event) {
    event.preventDefault();

    // Ajax
  }

  render() {
    const teamId = this.props.team['id'];

    return (
      <div>
        <button id="btn-delete" className="btn btn-danger pull-right" onClick={(event) => this.deleteTeam(event)}>Delete Team</button>
        <form action={`/teams/${teamId}/edit`} className="col-sm-4 col-sm-offset-4 jumbotron" method="POST" name="team">
          <div className="form-group">
            <input type="hidden" name="authenticity_token" value={$("meta[name='csrf-token']").attr("content")} />
            <input
              id="team-name" className="form-control" name="name" type="text" autoComplete="team-name"
              placeholder="name" defaultValue={this.props.team['name']} required
            />
          </div>
          <div className="form-group">
            <textarea
              id="description" className="form-control" name="description" type="text" autoComplete="description"
              placeholder="description" rows="4" cols="50" defaultValue={this.props.team['description']} required
            />
          </div>
          <br />
          {this.extractTeamMembers()}
          <button id="btn-cancel" className="btn btn-default" onClick={(event) => this.goBack(event)}>Cancel</button>
          <button id="btn-save" className="btn btn-primary pull-right" type="submit">Save</button>
        </form>
      </div>
    );
  }
}

EditTeam.propTypes = {
  greeting: PropTypes.string
};
export default EditTeam
