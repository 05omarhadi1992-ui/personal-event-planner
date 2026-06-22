import { createContext, useState } from "react";

// Create a global context to manage users and events throughout the application.
export const EventContext = createContext();

/**
 * EventProvider component.
 * Stores and manages application-wide state, including:
 * - User registration and authentication
 * - Event creation, editing, and deletion
 * - Tracking the event currently being edited
 */
export function EventProvider({ children }) {
  // Stores all events created within the application.
  const [events, setEvents] = useState([]);

  // Stores the event currently selected for editing.
  const [editingEvent, setEditingEvent] = useState(null);

  // Stores the currently logged-in user.
  const [user, setUser] = useState(null);

  // Stores all registered users.
  const [users, setUsers] = useState([]);

  /**
   * Registers a new user by adding them to the users array.
   * @param {Object} newUser - The user being registered.
   */
  function registerUser(newUser) {
    setUsers([...users, newUser]);
  }

  /**
   * Authenticates a user by checking their username and password.
   * Returns true if login succeeds, otherwise false.
   *
   * @param {string} username
   * @param {string} password
   * @returns {boolean}
   */
  function loginUser(username, password) {
    const foundUser = users.find(
      (u) => u.username === username && u.password === password,
    );

    if (foundUser) {
      setUser(foundUser);
      return true;
    }

    return false;
  }

  /**
   * Logs the current user out of the application.
   */
  function logoutUser() {
    setUser(null);
  }

  /**
   * Creates a new event and assigns ownership to
   * the currently logged-in user.
   *
   * @param {Object} event
   */
  function addEvent(event) {
    if (!user) return;

    const newEvent = {
      ...event,
      id: Date.now(),
      owner: user.username, // Attach event ownership to the logged-in user.
    };

    setEvents([...events, newEvent]);
  }

  /**
   * Deletes an event using its unique ID.
   *
   * @param {number} eventId
   */
  function deleteEvent(eventId) {
    setEvents((prevEvents) =>
      prevEvents.filter((event) => event.id !== eventId),
    );
  }

  /**
   * Updates the event currently selected for editing.
   *
   * @param {Object} updatedEvent
   */
  function editEvent(updatedEvent) {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === editingEvent.id ? updatedEvent : event,
      ),
    );
  }

  return (
    <EventContext.Provider
      value={{
        events,
        addEvent,
        deleteEvent,
        editEvent,

        editingEvent,
        setEditingEvent,

        user,
        users,
        registerUser,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}
