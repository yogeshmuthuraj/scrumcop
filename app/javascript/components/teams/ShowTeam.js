import React from 'react'
import PropTypes from 'prop-types'

class ShowTeam extends React.Component {
  render() {
    console.log('inr ender', this.props.owner_data);
    return (
      <div>
        <div>
          <h3>{this.props.team['name']}</h3>
          <h6>{this.props.team['description']}</h6>
          <h6>{`${this.props.owner_data.name} (owner)`}</h6>
        </div>
        {this.props.associate_data['associate_id'] === this.props.owner_data.id &&
          <a href="/teams/new" id="btn-create-team" className="btn btn-primary pull-right" type="submit">Edit Team</a>
        }
        <br />
      </div>
    );
  }
}

ShowTeam.propTypes = {
  greeting: PropTypes.string
};
export default ShowTeam
