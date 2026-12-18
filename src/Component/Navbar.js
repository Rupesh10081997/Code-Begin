import React from 'react'
import { Link } from 'react-router-dom';

function Navbar(props) {
  return (
    <div>
        <nav className={'navbar navbar-expand-lg navbar-' + props.mode + ' bg-' + props.mode}>
            <a className="navbar-brand mr-0 mr-md-2" href="/" aria-label="Bootstrap">
            <img src="https://dev.zokudo.com/zokudo-ui/static/img/autobots.png"  width="120px" alt="Logo" />
            </a>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav mr-auto">
                    <li className="nav-item active">
                        <Link className="nav-link" to="/">Home</Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to="/employee">Employee</Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to="/About">About</Link>
                    </li>
                </ul>
            </div>
            <div className="form-check form-switch">
                <label
                    className={`form-check-label ${props.mode === 'dark' ? 'text-white' : 'text-dark'}`}
                    htmlFor="switchCheckDefault"
                >
                    Enable Light mode
                </label>

                <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="switchCheckDefault"
                    onChange={props.toggleMode}
                    checked={props.mode === 'dark'}
                />

                <label
                    className={`form-check-label ${props.mode === 'dark' ? 'text-white' : 'text-dark'}`}
                    htmlFor="switchCheckDefault"
                >
                    Enable Dark mode
                </label>
            </div>
        </nav>
    </div>
    
  )
}
export default Navbar;