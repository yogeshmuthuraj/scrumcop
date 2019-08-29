import React from 'react'
import PropTypes from 'prop-types'

class Header extends React.Component {
  componentDidMount() {
    $(document).ready(function(){
      $('[data-toggle="popover"]').popover({ html: true })
    });
  }

  render() {
    let isHomeActive, isTeamsActive, isAssociatesActive;

    switch (window.location.pathname) {
      case '/':
        isHomeActive = 'active';
        break;
      case '/teams':
        isTeamsActive = 'active';
        break;
      case '/associates':
        isAssociatesActive = 'active';
        break;
      default:
        // no-op
    }

    return (
      <nav className="navbar navbar-default flat">
        <div className="container-fluid pad-left-15-pct pad-right-15-pct">
          <div className="navbar-header">
            <a className="navbar-brand" href="/">Tested</a>
          </div>
          <ul className="nav navbar-nav">
            <li className={isHomeActive}><a href="/">Home</a></li>
            <li className={isTeamsActive}><a href="/teams">Teams</a></li>
            <li className={isAssociatesActive}><a href="/associates">Associates</a></li>
          </ul>
          {this.props.associate_data && <ul className="nav navbar-nav pull-right">
            <li>
              <a href="#" data-toggle="popover" data-content="<a href='/logout'>Logout</a>" data-placement="bottom">
                {this.props.associate_data['name']} <span className="glyphicon glyphicon-triangle-bottom font-10" />
              </a>
            </li>
          </ul>}
          <form className="navbar-form pull-right" action="/search">
            <div className="input-group">
              <input type="text" className="form-control" placeholder="Search" />
              <div className="input-group-btn">
                <button className="btn btn-default search-btn" type="submit">
                  <i className="glyphicon glyphicon-search"></i>
                </button>
              </div>
            </div>
          </form>
        </div>
      </nav>
    );
  }
}

Header.propTypes = {
  greeting: PropTypes.string
};
export default Header
