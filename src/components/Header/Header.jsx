import "./Header.css";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import kalmovies from "../../assets/images/kalmovies.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header-outer-container">
      <div className="header_container">
        <div className="header_left">
          <img
            className="header_logo"
            src={kalmovies}
            alt="Kalmovies logo"
          />
          <button
            className="menu_toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
          <nav className={`header_nav ${menuOpen ? "header_nav_open" : ""}`}>
            <ul>
              <li>Home</li>
              <li>TV Shows</li>
              <li>Movies</li>
              <li>Latest</li>
              <li>My List</li>
              <li>Browse by Languages</li>
            </ul>
          </nav>
        </div>
        <div className="header_right">
          <ul>
            <li aria-label="Search">
              <SearchIcon />
            </li>
            <li className="notification_icon" aria-label="Notifications">
              <NotificationsNoneIcon />
            </li>
            <li className="account_icon" aria-label="Account">
              <AccountBoxIcon />
            </li>
            <li className="dropdown_icon" aria-label="Open account menu">
              <ArrowDropDownIcon />
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;
