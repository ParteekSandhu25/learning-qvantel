import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserList } from "../redux/userListSlice";

const UserList = () => {
  const dispatch = useDispatch();

  const users = useSelector((state) => state.users.items);

  const status = useSelector((state) => state.users.status);
  const error = useSelector((state) => state.users.error);

  useEffect(() => {
    if (status === "nothing") {
      dispatch(fetchUserList());
    }
  }, [status, dispatch]);

  if (status === "loading") {
    return <h1>Loading.....</h1>;
  }

  return (
    <div>
      <h1>Users</h1>
      {status === "failed" && <h2>Error:{error}</h2>}

      {status === "succeeded" &&
        users.map((user) => <h2 key={user.id}>{user.name}</h2>)}
    </div>
  );
};

export default UserList;
