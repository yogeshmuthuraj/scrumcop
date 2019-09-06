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

  componentDidMount() {
    $('#addUserModal').on('hidden.bs.modal', () => {
      $('#associate-search-bar').val('');
      this.setState({ associateSearchResult: null });
    });
  }

  extractTeamMembers(associates) {
    return (<TeamMembers associates={associates} canEdit />)
  }

  goBack(event) {
    event.preventDefault();

    window.history.back();
  }

  searchAssociate() {
    event.preventDefault();

    const searchText = $('#associate-search-bar').val();

    this.setState({
      associateSearchResult: null,
      searchLoading: true,
    });

    $.ajax({
      type: 'POST',
      url: `/associates/${searchText}/search_associate`,
      success: (result) => {
        this.setState({ associateSearchResult: result.associate_data });
      },
      error: (error) => {
        this.setState({ showError: true });
      },
      complete: () => {
        this.setState({ searchLoading: false });
      }
    });
  }

  associateSearchBar() {
    return (
      <div>
        <div className="input-group">
          <input type="text"
            className="form-control" id="associate-search-bar" placeholder="Search" autoComplete="associate-search-bar"
            autoFocus required
          />
          <div className="input-group-btn">
            <div className="spinner-border text-primary"></div>
            <button className="btn btn-default search-btn" onClick={(event) => this.searchAssociate(event)}>
              <i className="glyphicon glyphicon-search"></i>
            </button>
          </div>
        </div>
        {this.state.associateSearchResult && <div className="associate_search_result">
          <table className="table table-striped table-bordered table-hover data-table overflow-auto height-50% margin-top-20">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Organisation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{this.state.associateSearchResult.name}</td>
                <td>{this.state.associateSearchResult.email}</td>
                <td>{this.state.associateSearchResult.business_unit}</td>
              </tr>
            </tbody>
          </table>
        </div>}
      </div>
    );
  }

  addAssociate() {
    event.preventDefault();

    const associateId = $('#associate-search-bar').val();
    const teamId = this.props.team['id'];

    $.ajax({
      type: 'POST',
      url: `/teams/${associateId}/add_associate`,
      data: { teamId: teamId },
      success: (result) => {
        this.setState({ members: result });
      },
      error: (error) => {
        this.setState({ showError: true });
      },
      complete: () => {
        this.setState({ searchLoading: false });
      }
    });
  }

  openAddUserModal(event) {
    event.preventDefault();

    $('#addUserModal').modal();
    $(event.target).blur();
  }

  openDeleteModal(event) {
    event.preventDefault();

    $('#deleteTeamModal').modal();
    $(event.target).blur();
  }

  render() {
    const teamId = this.props.team['id'];
    const associates = this.props.associates;
    const AddUserModal = (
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
              {this.state.associateSearchResult &&
                <button id="btn-add-associate" className="btn btn-primary" onClick={() => this.addAssociate()}>
                  Add
                </button>
              }
            </div>
          </div>
        </div>
      </div>
    );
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
          <button id="btn-add" data-target="#addUserModal" data-toggle="modal"
            className="btn btn-success pull-right margin-bottom-20"
            onClick={(event) => this.openAddUserModal(event)}
          >
            Add Associate
          </button>
          {this.extractTeamMembers(associates)}
          {AddUserModal}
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
