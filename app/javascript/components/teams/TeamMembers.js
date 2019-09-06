import React from 'react'
import PropTypes from 'prop-types'

class TeamMembers extends React.Component {
  render() {
    const associates = this.props.associates;

    return (
      <table className="table table-striped table-bordered table-hover data-table overflow-auto height-50%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {associates.map((associate) => {
            return(
              <tr key={associate.id}>
                <td>{associate.id}</td>
                <td>{associate.name}</td>
                <td>{associate.email}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }
}

export default TeamMembers;
