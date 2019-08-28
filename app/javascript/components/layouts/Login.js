import React from 'react'
import PropTypes from 'prop-types'

class Login extends React.Component {
  render() {
    return (
      <form action="/login" className="col-sm-4 col-sm-offset-4 jumbotron login-box" method="post">
        <div className="text-center">
          <span className="glyphicon glyphicon-user font-50" />
        </div>
        <br/>
        <div className="form-group">
          <input type="hidden" name="authenticity_token" value={$("meta[name='csrf-token']").attr("content")} />
          <input
            id="associate-id" className="form-control" name="associate_id" type="text" autoComplete="associate_id"
            placeholder="associate id" autoFocus required
          />
        </div>
        <div className="form-group">
          <input
            id="password" className="form-control" name="password" type="password" autoComplete="password"
            placeholder="password" required
          />
        </div>
        <button id="btn-login" className="btn btn-block btn-primary" type="submit">Login</button>
      </form>
    );
  }
}

Login.propTypes = {
  greeting: PropTypes.string
};
export default Login
