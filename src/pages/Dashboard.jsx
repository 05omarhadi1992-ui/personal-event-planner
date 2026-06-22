import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";

/**
 * Dashboard component.
 * Displays all events that belong to the currently logged-in user.
 * Users can edit or delete their own events from this page.
 */
function Dashboard() {
  // Access event data, user information, and event management functions.
  const { events, deleteEvent, setEditingEvent, user } =
    useContext(EventContext);

  // Used to redirect the user when editing an event.
  const navigate = useNavigate();

  /**
   * Stores the selected event in context and
   * redirects the user to the Add Event page.
   * The AddEvent component will then populate
   * the form with the event's existing details.
   *
   * @param {Object} event
   */
  function handleEdit(event) {
    setEditingEvent(event);
    navigate("/add-event");
  }

  /**
   * Filter events so users can only view events
   * that belong to their account.
   * If no user is logged in, an empty array is returned.
   */
  const userEvents = user
    ? events.filter((event) => event.owner === user.username)
    : [];

  return (
    <div>
      <h1>Dashboard</h1>

      {/* Prevent guests from viewing event information */}
      {!user ? (
        <p>Please log in to view your events.</p>
      ) : userEvents.length === 0 ? (
        <p>No events yet.</p>
      ) : (
        userEvents.map((event) => (
          <div
            key={event.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h2>{event.name}</h2>

            <p>
              <strong>Date:</strong> {event.date}
            </p>

            <p>
              <strong>Time:</strong> {event.time}
            </p>

            <p>
              <strong>Description:</strong> {event.description}
            </p>

            <p>
              <strong>Location:</strong> {event.location}
            </p>

            {/* Edit the selected event */}
            <button onClick={() => handleEdit(event)}>Edit</button>

            {/* Delete the selected event using its unique ID */}
            <button onClick={() => deleteEvent(event.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;
