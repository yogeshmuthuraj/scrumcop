import React from 'react'
import PropTypes from 'prop-types'

class Header extends React.Component {
  render() {
    return (
      <nav className='navbar navbar-inverse'>
        <div className='container-fluid'>
          <div className='navbar-header'>
            <a className='navbar-brand' href='#'>Tested</a>
          </div>
          <ul className='nav navbar-nav'>
            <li className='active'><a href='#'>Home</a></li>
            <li><a href='#'>Teams</a></li>
            <li><a href='#'>{this.props.data}</a></li>
          </ul>
          <form className='navbar-form navbar-left pull-right' action='/action_page.php'>
            <div className='input-group'>
              <input type='text' className='form-control' placeholder='Search' />
              <div className='input-group-btn'>
                <button className='btn btn-default' type='submit'>
                  <i className='glyphicon glyphicon-search'></i>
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
