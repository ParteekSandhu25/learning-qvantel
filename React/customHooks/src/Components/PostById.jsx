import React from "react";
import { useParams } from "react-router-dom";

const PostById = () => {
  const { postId } = useParams();

  return <h1>PostById: {postId}</h1>;
};

export default PostById;
