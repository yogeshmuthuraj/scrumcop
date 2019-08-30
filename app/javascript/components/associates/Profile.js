import React from 'react'
import PropTypes from 'prop-types'

class Profile extends React.Component {
  extractTeams() {
    return (
      <div>
        <ul className="nav nav-tabs">
          <li className="active"><a href="#team1" data-toggle="pill">POTC</a></li>
          <li><a href="#team2" data-toggle="pill">Team2</a></li>
          <li><a href="#team3" data-toggle="pill">Team3</a></li>
        </ul>
        <div className="tab-content">
          <div id="team1" className="tab-pane fade in active">
            <h3>HOME</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>
          <div id="team2" className="tab-pane fade">
            <h3>Menu 1</h3>
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          </div>
          <div id="team3" className="tab-pane fade">
            <h3>Menu 2</h3>
            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.</p>
          </div>
        </div>
      </div>
    );
  }

  render() {
    const associateId = this.props.associate_data['associate_id'];

    return (
      <div>
        <div>
          <img src={`/associates/${associateId}/thumbnail`} width="64px" height="64px" alt="thumbnail" className="img-rounded" />
          <h3>{this.props.associate_data['name']}</h3>
          <h5>{this.props.associate_data['associate_id']}</h5>
          <h5>{this.props.associate_data['email']}</h5>
        </div>
        <br />
        {this.extractTeams()}
      </div>
    );
  }
}

Profile.propTypes = {
  greeting: PropTypes.string
};
export default Profile
