import React from 'react'
import PropTypes from 'prop-types'
import TeamMembers from './TeamMembers'
import LoadingOverlay from 'react-loading-overlay'

class ShowTeam extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      associateSearchResult: null,
      showError: false,
      members: null,
      searchLoading: false,
      adduserLoading: false,
    };

    Object.getOwnPropertyNames(ShowTeam.prototype).forEach((method) => {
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
    const canEdit = this.props.associate_data['associate_id'].toUpperCase() == this.props.owner_id ? true : false;

    return (
      <TeamMembers
        associates={associates}
        canEdit={canEdit}
        teamId={this.props.team['id']}
      />
    )
  }

  addAssociate() {
    event.preventDefault();

    const associateId = $('#associate-search-bar').val();
    const teamId = this.props.team['id'];

    this.setState({ adduserLoading: true });

    $.ajax({
      type: 'POST',
      url: `/teams/${teamId}/add_associate`,
      data: { associateId: associateId },
      success: (result) => {
        location.reload();
      },
      error: (error) => {
        this.setState({ adduserLoading: true });
      },
      complete: () => {
        this.setState({ adduserLoading: false });
      }
    });
  }

  openAddUserModal(event) {
    event.preventDefault();

    $('#addUserModal').modal();
    $(event.target).blur();
  }

  searchAssociate() {
    event.preventDefault();

    const searchText = $('#associate-search-bar').val();

    this.setState({ searchLoading: true });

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
              <tr className="info">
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

  render() {
    const teamId = this.props.team['id'];
    const associates = this.props.associates;
    const editTeamBtnclassName = this.props.associate_data['associate_id'].toUpperCase() == this.props.owner_id ? '' : 'invisible';
    const disabled = this.state.adduserLoading ? 'disabled' : '';
    let spinnerMessage;

    if (this.state.searchLoading) {
      spinnerMessage = 'Searching...';
    } else if (this.state.adduserLoading){
      spinnerMessage = 'Adding...';
    }

    const AddUserModal = (
      <div className="modal fade" id="addUserModal" role="dialog">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <button type="button" className="close" data-dismiss="modal">&times;</button>
              <h4 className="modal-title">Search Associate</h4>
            </div>
            <LoadingOverlay
            active={this.state.searchLoading || this.state.adduserLoading}
            spinner
            text={spinnerMessage}
            >
              <div className="modal-body search-modal-body">
                {this.associateSearchBar()}
              </div>
            </LoadingOverlay>
            <div className="modal-footer">
              <button type="button" className="btn btn-default" data-dismiss="modal">Close</button>
              {this.state.associateSearchResult &&
                <button id="btn-add-associate" className={`btn btn-primary ${disabled}`} onClick={() => this.addAssociate()}>
                  Add
                </button>
              }
            </div>
          </div>
        </div>
      </div>
    );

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
            <button id="btn-add" data-target="#addUserModal" data-toggle="modal"
              className={`btn btn-success pull-right margin-bottom-20 ${editTeamBtnclassName}`}
              onClick={(event) => this.openAddUserModal(event)}
            >
              Add Associate
            </button>
            {AddUserModal}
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
