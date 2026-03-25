import { useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 offset-md-3 text-center">
          <h1>oops! Something went wrong.</h1>
          <p>{error.message || error.statusText}</p>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
