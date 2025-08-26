import { useFetch } from "../Hooks/useFetch";

export const DisplayTitles = () => {
  const posts = useFetch("https://jsonplaceholder.typicode.com/posts");
  const titles = posts
    .filter((post) => post.userId === 1)
    .map((post) => post.title);
  return (
    <div
      style={{
        backgroundColor: "#a7e9f6ff", // light gray background
        borderRadius: "8px", // rounded corners
        boxShadow: "0 22px 18px rgba(0, 0, 0, 0.15)", // subtle shadow
        padding: "10px", // some spacing inside
        marginBottom: "10px", // spacing between items
      }}
    >
      <h1>Titles with userId 1</h1>

      <ul>
        {titles.map((title, index) => {
          return (
            <li key={index} style={{ textAlign: "left" }}>
              {title}
              {/* <hr /> */}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
