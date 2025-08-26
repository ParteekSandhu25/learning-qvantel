import PropTypes from "prop-types";

const ProfileCard = (prop) => {
  const { profile } = prop;
  return (
    <div>
      <table border={2}>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Email</th>
          <th>Address</th>
          <th>Desc</th>
        </tr>
        <tr>
          <td>{profile.userName}</td>
          <td>{profile.age}</td>
          <td>{profile.email}</td>
          <td>{profile.address}</td>
          <td>
            {profile.desc ? profile.desc : "Hi this is the default fallback"}
          </td>
        </tr>
      </table>
    </div>
  );
};

ProfileCard.prototype = {
  userName: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  email: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  desc: PropTypes.string,
};

export default ProfileCard;
