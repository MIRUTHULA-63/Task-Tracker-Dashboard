import { useNavigate } from "react-router-dom";
import ParticlesBackground from "../components/ParticlesBackground";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <ParticlesBackground />

      <form className="login-box" onSubmit={handleLogin}>
        <h1>Task Tracker</h1>

        <input type="email" placeholder="Enter Email" required />

        <input type="password" placeholder="Enter Password" required />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
