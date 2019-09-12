import React from 'react'
import PropTypes from 'prop-types'

class TeamMembers extends React.Component {
  removeAssociate(event, associateId) {
    event.preventDefault();

    const teamId = this.props.teamId;
    console.log('in removeAssociate');

    $.ajax({
      type: 'POST',
      url: `/teams/${teamId}/remove_associate`,
      data: { associateId: associateId },
      success: (result) => {
        location.reload();
      },
      error: (error) => {
        this.setState({ showError: true });
      },
      complete: () => {
        this.setState({ searchLoading: false });
      }
    });
  }

  render() {
    const associates = this.props.associates;

    return (
      <table className="table table-striped table-bordered table-hover data-table overflow-auto height-50%">
        <thead>
          <tr className="info">
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            {this.props.canEdit &&
              <th>Action</th>
            }
          </tr>
        </thead>
        <tbody>
          {associates.map((associate) => {
            return(
              <tr key={associate.id}>
                <td>{associate.id}</td>
                <td>{associate.name}</td>
                <td>{associate.email}</td>
                {this.props.canEdit &&
                  <td>
                    <button
                      onClick={(event) => this.removeAssociate(event, associate.id)} id="btn-remove-associate"
                      className="btn text-danger" type="button"
                      title="Remove"
                    >
                      <div className="text-center">
                        <span className="glyphicon glyphicon-remove" />
                      </div>
                    </button>
                  </td>
                }
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }
}

export default TeamMembers;
