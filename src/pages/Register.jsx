import { useState, useContext } from "react";
import { EventContext } from "../context/EventContext";

/**
 * Register component.
 * Allows new users to create an account by providing
 * their personal details and login credentials.
 */
function Register() {
  // Access the user registration function from context.
  const { registerUser } = useContext(EventContext);

  // Form state variables.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Stores success and validation messages for the user.
  const [message, setMessage] = useState("");

  /**
   * Handles user registration.
   * Validates input fields, creates a new user object,
   * and stores the user in application state.
   */
  function handleRegister() {
    // Ensure all required fields have been completed.
    if (!name || !email || !username || !password) {
      setMessage("❌ All fields are required");
      return;
    }

    // Perform a basic email format validation.
    if (!email.includes("@")) {
      setMessage("❌ Invalid email format");
      return;
    }

    // Create a new user object from the form data.
    const newUser = {
      name,
      email,
      username,
      password,
    };

    // Add the new user to the application's user list.
    registerUser(newUser);

    setMessage("✅ Account created successfully!");

    // Clear the form fields after successful registration.
    setName("");
    setEmail("");
    setUsername("");
    setPassword("");
  }

  return (
    <div>
      <h1>Register</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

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

      <button onClick={handleRegister}>Register</button>

      {/* Display validation and success messages */}
      <p>{message}</p>
    </div>
  );
}

export default Register;
