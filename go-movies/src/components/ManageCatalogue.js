import { useState, useEffect } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";

const ManageCatalogue = () => {
  const [movies, setMovies] = useState([]);
  const { jwtTokens } = useOutletContext();
  const navigate = useNavigate();
  useEffect(() => {
    if(jwtTokens==""){
      navigate("/login")
    }
    let headers = new Headers();
    headers.append("Content-Type", "application/json");
    headers.append("Authorization", "Bearer "+ jwtTokens)

    const requestOptions = {
      method: "GET",
      headers: headers,
    };

    fetch(`${process.env.REACT_APP_BACKEND}/admin/movies`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setMovies(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [jwtTokens,navigate]);

  return (
    <>
      <div>
        <h2>Manage Catalogue</h2>
        <hr />
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>Movie</th>
              <th>Release Date</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((m) => {
              return (
                <tr key={m.id}>
                  <td>
                    <Link to={`/admin/movie/${m.id}`}>{m.title}</Link>
                  </td>
                  <td>{m.release_date}</td>
                  <td>{m.mpaa_rating}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ManageCatalogue;
