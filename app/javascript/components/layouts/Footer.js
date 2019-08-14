import React from 'react'
import PropTypes from 'prop-types'

class Footer extends React.Component {
  render() {
    return (
      <div class="footer">
        <p>YK</p>
      </div>
    );
  }
}

Footer.propTypes = {
  greeting: PropTypes.string
};
export default Footer
