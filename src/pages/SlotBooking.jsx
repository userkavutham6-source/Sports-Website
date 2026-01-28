import { useState } from "react";
import { indoorSports, outdoorSports } from "../data/sportsData";

export default function SlotBooking() {
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    sport: "",
    type: "Outdoor",
    slot: ""
  });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.sport || !formData.slot) return alert("Fill all fields!");

    if (editIndex !== null) {
      const updated = [...bookings];
      updated[editIndex] = formData;
      setBookings(updated);
      setEditIndex(null);
    } else {
      setBookings([...bookings, formData]);
    }
    setFormData({ sport: "", type: "Outdoor", slot: "" });
  };

  const handleDelete = (index) => {
    const updated = bookings.filter((_, i) => i !== index);
    setBookings(updated);
  };

  const handleEdit = (index) => {
    setFormData(bookings[index]);
    setEditIndex(index);
  };

  const sportsList = formData.type === "Indoor" ? indoorSports : outdoorSports;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Slot Booking</h2>
      
      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <select name="type" value={formData.type} onChange={handleChange} style={{ padding: "5px", marginRight: "10px" }}>
          <option value="Outdoor">Outdoor</option>
          <option value="Indoor">Indoor</option>
        </select>

        <select name="sport" value={formData.sport} onChange={handleChange} style={{ padding: "5px", marginRight: "10px" }}>
          <option value="">Select Sport</option>
          {sportsList.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
        </select>

        <input
          type="text"
          name="slot"
          placeholder="Enter slot (e.g., 10:00-11:00)"
          value={formData.slot}
          onChange={handleChange}
          style={{ padding: "5px", marginRight: "10px" }}
        />

        <button type="submit" style={{ padding: "5px 15px" }}>
          {editIndex !== null ? "Update" : "Book"}
        </button>
      </form>

      {bookings.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h3>Your Bookings</h3>
          <table style={{ margin: "0 auto", borderCollapse: "collapse", width: "80%" }}>
            <thead>
              <tr>
                <th style={{ border: "1px solid #333", padding: "8px" }}>Type</th>
                <th style={{ border: "1px solid #333", padding: "8px" }}>Sport</th>
                <th style={{ border: "1px solid #333", padding: "8px" }}>Slot</th>
                <th style={{ border: "1px solid #333", padding: "8px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, index) => (
                <tr key={index}>
                  <td style={{ border: "1px solid #333", padding: "8px" }}>{b.type}</td>
                  <td style={{ border: "1px solid #333", padding: "8px" }}>{b.sport}</td>
                  <td style={{ border: "1px solid #333", padding: "8px" }}>{b.slot}</td>
                  <td style={{ border: "1px solid #333", padding: "8px" }}>
                    <button onClick={() => handleEdit(index)} style={{ marginRight: "5px" }}>Edit</button>
                    <button onClick={() => handleDelete(index)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}