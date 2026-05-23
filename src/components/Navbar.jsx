import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2>Task Tracker</h2>

      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Navbar;
