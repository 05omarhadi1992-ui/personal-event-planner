import { Link } from "react-router-dom";
import { useContext } from "react";
import { EventContext } from "../context/EventContext";

/**
 * Header component.
 * Displays the navigation menu and user authentication options.
 * Logged-in users can see a welcome message and logout button,
 * while guests can access the login and registration pages.
 */
function Header() {
  // Access the current user and logout function from context.
  const { user, logoutUser } = useContext(EventContext);

  return (
    <header>
      <nav>
        {/* Main navigation links available to all users */}
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/add-event">Add Event</Link>
        <Link to="/help">Help</Link>

        {/* Display login and registration links when no user is logged in */}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {/* Display welcome message and logout button when a user is logged in */}
        {user && (
          <>
            <span style={{ color: "white" }}>Welcome, {user.username}</span>

            <button
              onClick={logoutUser}
              style={{
                marginLeft: "10px",
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
