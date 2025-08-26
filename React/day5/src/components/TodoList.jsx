import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodoList } from "../redux/todoListSlice";

const TodoList = () => {
  const dispatch = useDispatch();

  const todos = useSelector((state) => state.todos.items);

  const status = useSelector((state) => state.todos.status);
  const error = useSelector((state) => state.todos.error);

  useEffect(() => {
    if (status === "nothing") {
      dispatch(fetchTodoList());
    }
  }, [status, dispatch]);

  if (status === "loading") {
    return <h1>Loading.....</h1>;
  }

  return (
    <div>
      <h1>Todos</h1>
      {status === "failed" && <h2>Error:{error}</h2>}

      {status === "succeeded" &&
        todos.map((todo) => <h2 key={todo.id}>{todo.title}</h2>)}
    </div>
  );
};

export default TodoList;
