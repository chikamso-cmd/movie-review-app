import "../styles/navbar.css";
import netflix from "../assets/netflix_icon.svg.png";
import profile from '../assets/profile.jpg'

const Navbar = () => {
  return (
    <div className="navcontent">
      <div className="logo">
        <img src={netflix} alt=" netflix logo" />
      </div>

      <div className="navlinks">
        <nav>
          <ul>
            <li className="active">movies</li>
            <li>tv shows</li>
            <li>series</li>
            <li>american</li>
          </ul>
        </nav>
      </div>
      <div className="search">
        <span className="material-symbols-outlined icon">search</span>
        <input type="search" name="" id="" placeholder="search..." />

        <div className="profiles">
          <span className="material-symbols-outlined">
            notifications_unread
          </span>
          {/* <img src={  profile} alt="profile" /> */}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
