import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";

/**
 * Login component.
 * Allows registered users to authenticate and access
 * their personal event dashboard.
 */
function Login() {
  // Access the login function from context.
  const { loginUser } = useContext(EventContext);

  // Used to redirect users after a successful login.
  const navigate = useNavigate();

  // Form state variables.
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Stores success and error messages displayed to the user.
  const [message, setMessage] = useState("");

  /**
   * Handles user login.
   * Validates form input, attempts authentication,
   * and redirects the user to the dashboard if successful.
   */
  function handleLogin() {
    // Ensure all required fields have been completed.
    if (!username || !password) {
      setMessage("❌ Please fill in all fields");
      return;
    }

    const success = loginUser(username, password);

    if (success) {
      setMessage("✅ Login successful!");

      // Redirect the user to their dashboard.
      navigate("/dashboard");
    } else {
      setMessage("❌ Invalid username or password");
    }
  }

  return (
    <div>
      <h1>Login</h1>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleLogin}>Login</button>

      {/* Display feedback messages to the user */}
      <p>{message}</p>
    </div>
  );
}

export default Login;
