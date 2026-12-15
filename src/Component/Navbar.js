import React from 'react'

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
                        <a className="nav-link" href="/">Home</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="/">About</a>
                    </li>
                </ul>
            </div>
            <div className="form-check form-switch">
                <label className="form-check-label text-light" htmlFor="switchCheckDefault">Enable Light mode</label>
                <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={props.toggleMode} />
                <label className="form-check-label text-light" htmlFor="switchCheckDefault">Enable dark mode</label>
            </div>
        </nav>
    </div>
    
  )
}
export default Navbar;