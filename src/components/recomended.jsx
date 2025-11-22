import "../styles/recomended.css";
import biggame from "../assets/biggame.jfif";

const Recomended = () => {
  return (
    <div className="recomended-container">
      <h1>recomended</h1>
          <div className="movie-cards">
              
        <div className="card">
          <img src={biggame} alt="biggame" />
          <div className="review">
            <figcaption>
              <h4 className="title">BIG GAME</h4>
              <h5> lorem ipsuim</h5>
            </figcaption>
            <p>55 lorem </p>
          </div>
              </div>
        <div className="card">
          <img src={biggame} alt="biggame" />
          <div className="review">
            <figcaption>
              <h4 className="title">Lorem, ipsium</h4>
              <h5> lorem ipsuim</h5>
            </figcaption>
            <p>55 lorem </p>
          </div>
              </div>
        <div className="card">
          <img src={biggame} alt="biggame" />
          <div className="review">
            <figcaption>
              <h4 className="title">Lorem, ipsium</h4>
              <h5> lorem ipsuim</h5>
            </figcaption>
            <p>55 lorem </p>
          </div>
              </div>
        <div className="card">
          <img src={biggame} alt="biggame" />
          <div className="review">
            <figcaption>
              <h4 className="title">Lorem, ipsium</h4>
              <h5> lorem ipsuim</h5>
            </figcaption>
            <p>55 lorem </p>
          </div>
              </div>
        <div className="card">
          <img src={biggame} alt="biggame" />
          <div className="review">
            <figcaption>
              <h4 className="title">Lorem, ipsium</h4>
              <h5> lorem ipsuim</h5>
            </figcaption>
            <p>55 lorem </p>
          </div>
              </div>
              
      </div>
    </div>
  );
};

export default Recomended;
