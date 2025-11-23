import "../styles/sidebar.css";
import avatar from "../assets/avatar.jfif";
import damsel from "../assets/damsel.jfif";
import biggame from "../assets/biggame.jfif";
import the_greatwall from "../assets/the-greatwall.jfif";

const Sidebar = () => {
  return (
    <div className="sidebar-wrapper">
      <div className="header">
        <h2>genres</h2>
        <h2>lorem</h2>
      </div>
      <div className="genres">
        <li>action</li>
        <li>commedy</li>
      </div>
      <div className="genres">
        <li>drama</li>
        <li>horror</li>
      </div>
      <div className="genres">
        <li>thriller</li>
        <li>anime</li>
      </div>
      <div className="genres">
        <li>crime</li>
        <li>sci-fi</li>
      </div>
      <div className="genres">
        <li>fantasy</li>
        <li>biography</li>
      </div>

      <div className="top-rated">
        <h4>top rated</h4>
        <div className="rates-container">
          <div className="rate-content">
            <figure>
              <img src={avatar} alt=" john wick" />
              <figcaption>
                <h5>Avatar 4</h5>
                <p>Lorem, ipsum dolor.</p>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
              </figcaption>
            </figure>
          </div>
          <div className="rate-content">
            <figure>
              <img src={damsel} alt=" john wick" />
              <figcaption>
                <h5>damsel "the sequal"</h5>
                <p>Lorem, ipsum dolor.</p>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
              </figcaption>
            </figure>
          </div>
          <div className="rate-content">
            <figure>
              <img src={biggame} alt=" john wick" />
              <figcaption>
                <h5>big game</h5>
                <p>Lorem, ipsum dolor.</p>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
              </figcaption>
            </figure>
          </div>
          <div className="rate-content">
            <figure>
              <img src={the_greatwall} alt=" john wick" />
              <figcaption>
                <h5>the great wall s02</h5>
                <p>Lorem, ipsum dolor.</p>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
                <span className="material-symbols-outlined star">star</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Sidebar;
