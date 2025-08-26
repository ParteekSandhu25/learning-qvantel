import React from "react";
import { Link, Outlet } from "react-router-dom";

const Posts = () => {
  return (
    <div>
      <br />
      <Link to={"create/new"}>Create New Post</Link>
      <br />
      <br />
      <Link to={"parteek-sandhu"}>Parteek Sandhu's Post</Link>
      <Outlet />
    </div>
  );
};

export default Posts;
