import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import ErrorPage from "./components/ErrorPage";
import {
  createBrowserRouter,
  Routes,
  Route,
  createRoutesFromElements,
  RouterProvider,
} from "react-router";
import Home from "./components/Home";
import Movies from "./components/Movies";
import Genres from "./components/Genres";
import EditMovie from "./components/EditMovie";
import ManageCatalogue from "./components/ManageCatalogue";
import GraphQL from "./components/GraphQL";
import Login from "./components/Login";
import Movie from "./components/Movie";
import OneGenre from "./components/OneGenre";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />} errorElement={<ErrorPage />}>
      <Route index element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/movies/:id" element={<Movie />} />
      <Route path="/genres" element={<Genres />} />
      <Route path="/genres/:id" element={<OneGenre/>} />
      <Route path="/admin/movie/0" element={<EditMovie />} />
      <Route path="/admin/movie/:id" element={<EditMovie />} />
      <Route path="/manage-catalogue" element={<ManageCatalogue />} />
      <Route path="/graphql" element={<GraphQL />} />
      <Route path="/login" element={<Login />} />
    </Route>
  )
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
