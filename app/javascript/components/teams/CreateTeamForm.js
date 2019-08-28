import React from 'react'
import PropTypes from 'prop-types'

class CreateTeamForm extends React.Component {
  goBack(event) {
    event.preventDefault();

    window.history.back();
  }

  render() {
    return (
      <form action="/teams" className="col-sm-4 col-sm-offset-4 jumbotron" method="post" name="team">
        <div className="text-center">
          <span className="glyphicon glyphicon-briefcase font-50" />
        </div>
        <br/>
        <div className="form-group">
          <input type="hidden" name="authenticity_token" value={$("meta[name='csrf-token']").attr("content")} />
          <input
            id="team-name" className="form-control" name="name" type="text" autoComplete="team-name"
            placeholder="name" autoFocus required
          />
        </div>
        <div className="form-group">
          <textarea
            id="description" className="form-control" name="description" type="text" autoComplete="description"
            placeholder="description" rows="4" cols="50" required
          />
        </div>
        <button id="btn-cancel" className="btn btn-default" onClick={(event) => this.goBack(event)}>Cancel</button>
        <button id="btn-login" className="btn btn-primary pull-right" type="submit">Create</button>
      </form>
    );
  }
}

CreateTeamForm.propTypes = {
  greeting: PropTypes.string
};
export default CreateTeamForm
