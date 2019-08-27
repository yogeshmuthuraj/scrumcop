import React from 'react'
import PropTypes from 'prop-types'

class TeamMembers extends React.Component {
  render() {
    return (
      <table className="table table-striped table-bordered table-hover data-table overflow-auto height-50%">
        <thead>
          <tr>
            <th>Associates</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>John</td>
          </tr>
          <tr>
            <td>Mary</td>
          </tr>
          <tr>
            <td>July</td>
          </tr>
        </tbody>
      </table>
    );
  }
}

TeamMembers.propTypes = {
  greeting: PropTypes.string
};
export default TeamMembers
