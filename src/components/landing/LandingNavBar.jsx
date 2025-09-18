import React from 'react';
import {NavLink} from "react-router-dom";

import './LandingNavBar.css';

import logo from '../../assets/image/logo.svg';
const LandingNavBar = () => {
  return (
      <div className={'landing-nav-bar'}>
          <div className={'nav-left'}>
              <div className={'logo'}>
                  <img src={logo} alt={'logo'} />
              </div>
              <div className={'nav-links'}>
                  <div className={'separator'}></div>
                  <NavLink to={'/'} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
                      Home
                  </NavLink>
                  <div className={'separator'}></div>
                  <NavLink to={'/about'} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
                      About
                  </NavLink>
                  <div className={'separator'}></div>
                  <NavLink to={'/contact'} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
                      Contact
                  </NavLink>
              </div>
          </div>
          <div className={'nav-right'}>
                  <NavLink to={'/login'} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
                      Login
                  </NavLink>
          </div>
      </div>
  )
};
export default LandingNavBar;