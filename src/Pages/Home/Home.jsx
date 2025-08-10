import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";

function Home() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({ id: null, name: "", price: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);


  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.price.trim()) {
      Swal.fire("Error", "Please fill in both name and price.", "error");
      return;
    }

    if (isNaN(form.price)) {
      Swal.fire("Error", "Price must be a number.", "error");
      return;
    }

    if (isEditing) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === form.id ? { ...p, name: form.name, price: form.price } : p
        )
      );
      Swal.fire("Success", "Product updated successfully.", "success");
      setIsEditing(false);
    } else {
      const newProduct = {
        id: Date.now(),
        name: form.name,
        price: form.price,
      };
      setProducts((prev) => [...prev, newProduct]);
      Swal.fire("Success", "Product added successfully.", "success");
    }

    setForm({ id: null, name: "", price: "" });
  }

  function handleDelete(id) {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to recover this product!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        Swal.fire("Deleted!", "The product has been deleted.", "success");
      }
    });
  }

  function startEdit(product) {
    setForm(product);
    setIsEditing(true);
  }

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <div className="w-form">
        <h2 className="mb-4 text-center">Task</h2>

        <div className="mb-3 position-relative">
          <input type="text" className="form-control" placeholder="Search for a product..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            id="search"
          />
          <label htmlFor="search" className="position-absolute top-50 translate-middle-y search-icon">
            <i class="fa-solid fa-magnifying-glass cursor"></i>
          </label>
        </div>

        <form onSubmit={handleSubmit} className="mb-4">
          <div className="input-group">
            <input type="text" name="name" className="form-control" placeholder="Product name"
              value={form.name}
              onChange={handleChange}
            />
            <input type="text" name="price" className="form-control" placeholder="Price"
              value={form.price}
              onChange={handleChange}
            />
            <button type="submit" className={`btn btn-${isEditing ? "warning" : "primary"}`}>
              {isEditing ? "Update" : "Add"}
            </button>



            {/* edit */}
            {isEditing && (
              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={() => {
                  setIsEditing(false);
                  setForm({ id: null, name: "", price: "" });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th >Product Name</th>
              <th>Price</th>
              <th style={{ width: "150px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.price}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => startEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;

