// Outfit Recommender Project
// Header JavaScript source code
//
// Author: Kyle Hong
// Version: 1.0
//
import './Header.css';

// props info is from App.js
function Header(props) {
  return (
    <div className="Header">
        {/* The header's text is using the h1 tag. */}
        <h1>{props.text}</h1>
    </div>
  );
}

export default Header;
