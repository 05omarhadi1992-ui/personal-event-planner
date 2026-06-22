import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";

/**
 * AddEvent component.
 * Allows users to create new events or edit existing events.
 * When an event is selected for editing, the form is automatically
 * populated with the event's current details.
 */
function AddEvent() {
  // Access event management functions and editing state from context.
  const { addEvent, editEvent, editingEvent, setEditingEvent } =
    useContext(EventContext);

  // Used to redirect users after submitting the form.
  const navigate = useNavigate();

  // Form state variables.
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  /**
   * Populate the form when an event has been selected for editing.
   * This allows users to modify existing event details.
   */
  useEffect(() => {
    if (editingEvent) {
      setName(editingEvent.name);
      setDate(editingEvent.date);
      setTime(editingEvent.time);
      setDescription(editingEvent.description);
      setLocation(editingEvent.location);
    }
  }, [editingEvent]);

  /**
   * Handles form submission.
   * Creates a new event when adding,
   * or updates an existing event when editing.
   */
  function handleSubmit() {
    const newEvent = {
      name,
      date,
      time,
      description,
      location,

      // Preserve the original ID when editing.
      id: editingEvent ? editingEvent.id : Date.now(),

      // Preserve ownership when updating an existing event.
      owner: editingEvent ? editingEvent.owner : undefined,
    };

    // Determine whether the form is creating or updating an event.
    if (editingEvent === null) {
      addEvent(newEvent);
    } else {
      editEvent(newEvent);
      setEditingEvent(null);
    }

    // Clear the form fields after submission.
    setName("");
    setDate("");
    setTime("");
    setDescription("");
    setLocation("");

    // Return the user to the dashboard.
    navigate("/dashboard");
  }

  return (
    <div>
      <h1>{editingEvent ? "Edit Event" : "Add Event"}</h1>

      <input
        placeholder="Event Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br />
      <br />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleSubmit}>
        {editingEvent ? "Update Event" : "Add Event"}
      </button>
    </div>
  );
}

export default AddEvent;
