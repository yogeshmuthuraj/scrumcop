import React from 'react'
import PropTypes from 'prop-types'
import TeamMembers from './TeamMembers'

class EditTeam extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      associateSearchResult: null,
      showError: false,
      members: null,
      searchLoading: false,
    };

    Object.getOwnPropertyNames(EditTeam.prototype).forEach((method) => {
      this[method] = this[method].bind(this);
    });
  }

  goBack(event) {
    event.preventDefault();

    window.history.back();
  }

  openDeleteModal(event) {
    event.preventDefault();

    $('#deleteTeamModal').modal();
    $(event.target).blur();
  }

  render() {
    const teamId = this.props.team['id'];
    const associates = this.props.associates;
    const DeleteTeamModal = (
      <div className="modal fade" id="deleteTeamModal" role="dialog">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <button type="button" className="close" data-dismiss="modal">&times;</button>
              <h4 className="modal-title">Delete Team</h4>
            </div>
            <div className="modal-body">
              Are you sure you want to delete this team?
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-default" data-dismiss="modal">Close</button>
              <a
                href={`/teams/${teamId}`} id="btn-delete"
                className="btn btn-danger"
                data-method="delete"
              >
                Delete Team
              </a>
            </div>
          </div>
        </div>
      </div>
    );

    return (
      <div>
        <form action={`/teams/${teamId}/edit`} className="col-sm-8 col-sm-offset-2 jumbotron" method="POST" name="team" noValidate>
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
          {DeleteTeamModal}
          <button id="btn-delete-team" data-target="#deleteTeamModal" data-toggle="modal"
            className="btn btn-danger"
            onClick={(event) => this.openDeleteModal(event)}
          >
            Delete Team
          </button>
          <button id="btn-save-team" className="btn btn-primary pull-right" type="submit">Save</button>
          <button id="btn-cancel"
            className="btn btn-default pull-right margin-right-10" onClick={(event) => this.goBack(event)}>
            Cancel
          </button>
        </form>
      </div>
    );
  }
}

export default EditTeam;
