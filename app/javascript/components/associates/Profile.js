import React from 'react'
import PropTypes from 'prop-types'

class Profile extends React.Component {
  render() {
    console.log('data');
    console.log(this.props.data);
    return (
      <div>
        <div>{this.props.data['name']}</div>
        <div>{this.props.data['associate_id']}</div>
        <div>{this.props.data['manager']}</div>
        <div>{this.props.data['email']}</div>
      </div>
    );
  }
}

Profile.propTypes = {
  greeting: PropTypes.string
};
export default Profile
