import { useState } from "react";

function Furniture() {

  const [form, setForm] = useState({
    FurnitureId: "",
    FurnitureName: "",
    FurnitureOwnerName: ""
  });

  const [data, setData] = useState([]);

  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // UPDATE
    if (editIndex !== null) {

      const updatedData = [...data];

      updatedData[editIndex] = form;

      setData(updatedData);

      setEditIndex(null);

    } else {

      // INSERT
      setData([...data, form]);
    }

    setForm({
      FurnitureId: "",
      FurnitureName: "",
      FurnitureOwnerName: ""
    });
  };

  const handleDelete = (index) => {
    const filtered = data.filter((_, i) => i !== index);
    setData(filtered);
  };

  const handleEdit = (index) => {

    setForm(data[index]);

    setEditIndex(index);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="bg-white p-6 rounded-xl shadow-md max-w-xl mx-auto">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Furniture Management
        </h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="FurnitureId"
            placeholder="Furniture ID"
            value={form.FurnitureId}
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4"
          />

          <input
            type="text"
            name="FurnitureName"
            placeholder="Furniture Name"
            value={form.FurnitureName}
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4"
          />

          <input
            type="text"
            name="FurnitureOwnerName"
            placeholder="Owner Name"
            value={form.FurnitureOwnerName}
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4"
          />

          <button className="w-full bg-blue-600 text-white p-2 rounded">
            {editIndex !== null ? "Update Furniture" : "Save Furniture"}
          </button>

        </form>

      </div>

      <div className="max-w-4xl mx-auto mt-10">

        <table className="w-full bg-white shadow-md rounded-xl overflow-hidden">

          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Furniture</th>
              <th className="p-3">Owner</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>

            {data.map((item, index) => (
              <tr key={index} className="text-center border-b">

                <td className="p-3">{item.FurnitureId}</td>

                <td className="p-3">{item.FurnitureName}</td>

                <td className="p-3">{item.FurnitureOwnerName}</td>

                <td className="p-3 flex gap-2 justify-center">

                  <button
                    className="bg-green-600 text-white px-3 py-1 rounded"
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </button>

                  <button
                    className="bg-red-600 text-white px-3 py-1 rounded"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Furniture;