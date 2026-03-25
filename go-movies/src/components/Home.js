import { Link } from "react-router";
import Ticket from "../images/movie1.png";
const Home = () => {
  return (
    <>
      <div className="text-center">
        <h2>Find a movie to watch!</h2>
        <Link to="/movies">
          <img
            src={Ticket}
            alt="Movie Poster"
            style={{ width: "150px", height: "auto" }}
          ></img>
        </Link>
      </div>
    </>
  );
};

export default Home;
