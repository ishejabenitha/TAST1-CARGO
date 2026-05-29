import { useEffect, useState } from "react";
import axios from "axios";

function Export() {

  const API = "http://localhost:5000/export";

  const [exports, setExports] = useState([]);

  const [form, setForm] = useState({
    FurnitureId: "",
    ExportDate: "",
    Quantity: ""
  });

  const [editId, setEditId] = useState(null);

  const fetchExports = async () => {
    try {
      const res = await axios.get(`${API}/all`);
      setExports(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchExports();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const addExport = async () => {
    try {
      await axios.post(`${API}/add`, form);

      alert("Export added");

      setForm({
        FurnitureId: "",
        ExportDate: "",
        Quantity: ""
      });

      fetchExports();

    } catch (error) {
      alert("Failed to add export");
    }
  };

  const deleteExport = async (id) => {
    try {
      await axios.delete(`${API}/delete/${id}`);
      fetchExports();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const startEdit = (item) => {
    setForm({
      FurnitureId: item.FurnitureId,
      ExportDate: item.ExportDate?.slice(0, 10),
      Quantity: item.Quantity
    });

    setEditId(item._id);
  };

  const updateExport = async () => {
    try {
      await axios.put(`${API}/update/${editId}`, form);

      alert("Updated successfully");

      setEditId(null);

      setForm({
        FurnitureId: "",
        ExportDate: "",
        Quantity: ""
      });

      fetchExports();

    } catch (error) {
      alert("Update failed");
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">

        <h1 className="text-2xl font-bold text-center mb-4">
          Export Management
        </h1>

        <div className="space-y-3">

          <input
            type="number"
            name="FurnitureId"
            value={form.FurnitureId}
            onChange={handleChange}
            placeholder="Furniture ID"
            className="w-full border p-2 rounded"
          />

          <input
            type="date"
            name="ExportDate"
            value={form.ExportDate}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            name="Quantity"
            value={form.Quantity}
            onChange={handleChange}
            placeholder="Quantity"
            className="w-full border p-2 rounded"
          />

          {editId ? (
            <button
              onClick={updateExport}
              className="w-full bg-yellow-500 text-white p-2 rounded"
            >
              Update Export
            </button>
          ) : (
            <button
              onClick={addExport}
              className="w-full bg-blue-600 text-white p-2 rounded"
            >
              Add Export
            </button>
          )}

        </div>
      </div>

      {/* LIST */}
      <div className="max-w-4xl mx-auto mt-6">

        {exports.map((item) => (

          <div key={item._id} className="bg-white p-4 mb-3 rounded shadow">

            <p><b>Furniture ID:</b> {item.FurnitureId}</p>
            <p><b>Date:</b> {new Date(item.ExportDate).toLocaleDateString()}</p>
            <p><b>Quantity:</b> {item.Quantity}</p>

            <div className="space-x-2 mt-2">

              <button
                onClick={() => startEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteExport(item._id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Export;