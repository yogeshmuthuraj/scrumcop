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

  searchAssociate() {

  }

  associateSearchBar() {
    return (
      <div className="input-group">
        <input type="text" className="form-control" id="associate-search-bar" placeholder="Search" />
        <div className="input-group-btn">
          <button className="btn btn-default search-btn" onClick={(event) => this.searchAssociate(event)}>
            <i className="glyphicon glyphicon-search"></i>
          </button>
        </div>
      </div>
    );
  }

  openAddUserModal() {
    event.preventDefault();

    $('#addUserModal').modal();
  }

  render() {
    const teamId = this.props.team['id'];

    return (
      <div>
        <a
          href={`/teams/${teamId}`} id="btn-delete"
          className="btn btn-danger pull-right"
          data-method="delete"
        >
          Delete Team
        </a>
        <form action={`/teams/${teamId}/edit`} className="col-sm-4 col-sm-offset-4 jumbotron" method="POST" name="team">
          <div className="form-group">
            <input type="hidden" name="authenticity_token" value={$("meta[name='csrf-token']").attr("content")} />
            <input
              id="team-name" className="form-control" name="name" type="text" autoComplete="team-name"
              placeholder="name" defaultValue={this.props.team['name']} autoFocus required
            />
          </div>
          <div className="form-group">
            <textarea
              id="description" className="form-control" name="description" type="text" autoComplete="description"
              placeholder="description" rows="4" cols="50" defaultValue={this.props.team['description']} required
            />
          </div>
          <br />
          <div className="modal fade" id="addUserModal" role="dialog">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <button type="button" className="close" data-dismiss="modal">&times;</button>
                  <h4 className="modal-title">Search Associate</h4>
                </div>
                <div className="modal-body">
                  {this.associateSearchBar()}
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-default" data-dismiss="modal">Close</button>
                </div>
              </div>
            </div>
          </div>
          <button id="btn-add" data-target="#addUserModal" data-toggle="modal"
            className="btn btn-success pull-right margin-bottom-20"
            onClick={(event) => this.openAddUserModal(event)}
          >
            Add Associate
          </button>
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
