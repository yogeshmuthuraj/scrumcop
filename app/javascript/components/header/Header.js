import React from 'react'
import PropTypes from 'prop-types'

class Header extends React.Component {
  render() {
    return (
      <div>
        <nav className='navbar navbar-inverse'>
          <div className='container-fluid'>
            <div className='navbar-header'>
              <a className='navbar-brand' href='#'>WebSiteName</a>
            </div>
            <ul className='nav navbar-nav'>
              <li className='active'><a href='#'>Home</a></li>
              <li><a href='#'>Page 1</a></li>
              <li><a href='#'>Page 2</a></li>
            </ul>
            <form className='navbar-form navbar-left' action='/action_page.php'>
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
        <div className="container">
          <h2>Button Styles</h2>
          <button type="button" className="btn">Basic</button>
          <button type="button" className="btn btn-default">Default</button>
          <button type="button" className="btn btn-primary">Primary</button>
          <button type="button" className="btn btn-success">Success</button>
          <button type="button" className="btn btn-info">Info</button>
          <button type="button" className="btn btn-warning">Warning</button>
          <button type="button" className="btn btn-danger">Danger</button>
          <button type="button" className="btn btn-link">Link</button>
        </div>
      </div>
    );
  }
}

Header.propTypes = {
  greeting: PropTypes.string
};
export default Header
