import { useEffect, useState } from "react";
import axios from "axios";

function Import() {

  const API = "http://localhost:5000/import";

  const [imports, setImports] = useState([]);

  const [form, setForm] = useState({
    furnitureId: "",
    quantity: "",
    importDate: ""
  });

  const [editId, setEditId] = useState(null);

  const fetchImports = async () => {
    try {
      const res = await axios.get(`${API}/all`);
      setImports(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchImports();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addImport = async () => {
    try {
      await axios.post(`${API}/add`, form);

      alert("Import added");

      setForm({
        furnitureId: "",
        quantity: "",
        importDate: ""
      });

      fetchImports();

    } catch (error) {
      alert("Failed to add import");
    }
  };

  const deleteImport = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchImports();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const startEdit = (item) => {
    setForm(item);
    setEditId(item._id);
  };

  const updateImport = async () => {
    try {
      await axios.put(`${API}/${editId}`, form);

      alert("Updated");

      setEditId(null);

      setForm({
        furnitureId: "",
        quantity: "",
        importDate: ""
      });

      fetchImports();

    } catch (error) {
      alert("Update failed");
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">

        <h1 className="text-2xl font-bold text-center mb-4">
          Import Management
        </h1>

        {/* FORM */}
        <div className="space-y-3">

          <input
            type="text"
            name="furnitureId"
            value={form.furnitureId}
            onChange={handleChange}
            placeholder="Furniture ID"
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            placeholder="Quantity"
            className="w-full border p-2 rounded"
          />

          <input
            type="date"
            name="importDate"
            value={form.importDate}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {editId ? (
            <button
              onClick={updateImport}
              className="w-full bg-yellow-500 text-white p-2 rounded"
            >
              Update Import
            </button>
          ) : (
            <button
              onClick={addImport}
              className="w-full bg-blue-600 text-white p-2 rounded"
            >
              Add Import
            </button>
          )}

        </div>

      </div>

      {/* LIST */}
      <div className="max-w-4xl mx-auto mt-6">

        {imports.map((item) => (

          <div key={item._id} className="bg-white p-4 mb-3 rounded shadow">

            <p><b>Furniture:</b> {item.furnitureId}</p>
            <p><b>Quantity:</b> {item.quantity}</p>
            <p><b>Date:</b> {item.importDate}</p>

            <div className="space-x-2 mt-2">

              <button
                onClick={() => startEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteImport(item._id)}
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

export default Import;