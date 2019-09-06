import React from 'react'
import PropTypes from 'prop-types'
import ReactHtmlParser from 'react-html-parser'

class Profile extends React.Component {
  extractTeams(teams) {
    const teamsName = [];
    const teamsContent = [];

    teams.map((team) => {
      teamsName.push(`<li><a href="#team${team.id}" data-toggle="pill">${team.name}</a></li>`)
      teamsContent.push(`
        <div id="team${team.id}" className="tab-pane fade in active">
          <p>${team.description}</p>
        </div>`
      )
    });

    return (
      <div>
        <ul className="nav nav-tabs associate-teams">
          {teams.map((team) => {
            return (<li key={team.id}><a href={`#team${team.id}`} data-toggle="pill">{team.name}</a></li>);
          })}
        </ul>
        <div className="tab-content">
          {teams.map((team) => {
            return (
              <div key={team.id} id={`team${team.id}`} className="margin-top-20 tab-pane fade in active">
                <p>{team.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  componentDidMount() {
    // Adding active to the first team
    $('.associate-teams').children().first().addClass('active');
  }

  render() {
    const associateId = this.props.associate_data['associate_id'];
    const teams = this.props.associate_teams;

    console.log('associate_teams', this.props.associate_teams);

    return (
      <div>
        <div>
          <img src={`/associates/${associateId}/thumbnail`} width="64px" height="77px" alt="thumbnail" className="img-rounded" />
          <h3>{this.props.associate_data['name']}</h3>
          <h5>{associateId}</h5>
          <h5>{this.props.associate_data['email']}</h5>
        </div>
        <br />
        {this.extractTeams(teams)}
      </div>
    );
  }
}

export default Profile;
