
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashBoard() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [newPrice, setNewPrice] = useState("");
  const [newProduct, setNewProduct] = useState({
    name : "",
    price: "",
    category: "",
    image : ""
  });

  // Check admin authentication and fetch products
  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetch(`${import.meta.env.VITE_API_URL}/api/products`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log("Error fetching products:", error);
      });
  }, [navigate]);

  // Delete product
  const handleDelete = (id) => {
    const token = sessionStorage.getItem("adminToken");

    fetch(`${import.meta.env.VITE_API_URL}/api/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete product");
        }

        return response.json();
      })
      .then((data) => {
        console.log(data.message);

        setProducts((prevProducts) =>
          prevProducts.filter((product) => product.id !== id)
        );
      })
      .catch((error) => {
        console.log("Delete error:", error);
      });
  };

  // Start editing a product
  const handleEdit = (product) => {
    setEditId(product.id);
    setNewPrice(String(product.price));
  };

  // Update product price
  const handleUpdate = (id) => {
    const token = sessionStorage.getItem("adminToken");

    if (newPrice.trim() === "" || Number(newPrice) <= 0) {
      alert("Please enter a valid price.");
      return;
    }

    fetch(`${import.meta.env.VITE_API_URL}/api/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        price: Number(newPrice)
      })
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to update product");
        }

        return response.json();
      })
      .then((data) => {
        console.log(data.message);

        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.id === id
              ? { ...product, price: Number(newPrice) }
              : product
          )
        );

        setEditId(null);
        setNewPrice("");
      })
      .catch((error) => {
        console.log("Update error:", error);
      });
  };

  const handleProductChange = (e)=>{
    const{name, value} = e.target;
    setNewProduct((prev)=>({
      ...prev,
      [name]:value
    }));
  }

  const handleAddProduct = (e) => {
  e.preventDefault();
  const token = sessionStorage.getItem("adminToken");

  if (
    !newProduct.name.trim() ||
    !newProduct.price ||
    !newProduct.category.trim() ||
    !newProduct.image.trim()
  ) {
    alert("Please fill in all fields.");
    return;
  }

  if (Number(newProduct.price) <= 0) {
    alert("Price must be greater than 0.");
    return;
  }

  fetch(`${import.meta.env.VITE_API_URL}/api/products`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  },
  body: JSON.stringify({
    ...newProduct,
    price: Number(newProduct.price)
  })
})
  .then((response) => {
    if (!response.ok) {
      throw new Error("Failed to add product");
    }

    return response.json();
  })
  .then((data) => {
  setProducts((prevProducts) => [
    ...prevProducts,
    data.product
  ]);

  setNewProduct({
    name: "",
    price: "",
    category: "",
    image: ""
  });

  console.log(data.message);
})

  .catch((error) => {
    console.log("Add product error:", error);
  });
}

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>
     <form onSubmit={handleAddProduct} className="bg-white p-6 rounded-xl shadow mb-8">
  <h2 className="text-xl font-bold mb-4">
    Add New Product
  </h2>

  <input
    type="text"
    name="name"
    placeholder="Product name"
    value={newProduct.name}
    onChange={handleProductChange}
    className="w-full border p-3 rounded-lg mb-3"
  />

  <input
    type="number"
    name="price"
    placeholder="Product price"
    value={newProduct.price}
    onChange={handleProductChange}
    className="w-full border p-3 rounded-lg mb-3"
  />

  <input
    type="text"
    name="category"
    placeholder="Category"
    value={newProduct.category}
    onChange={handleProductChange}
    className="w-full border p-3 rounded-lg mb-3"
  />

  <input
    type="text"
    name="image"
    placeholder="Image path (e.g. /images/Tshirt.jpg)"
    value={newProduct.image}
    onChange={handleProductChange}
    className="w-full border p-3 rounded-lg mb-3"
  />

  <button
    type="submit"
    className="bg-blue-600 text-white px-5 py-2 rounded-lg"
  >
    Add Product
  </button>
</form> 

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-5 rounded-xl shadow"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />

            <h2 className="text-xl font-semibold">
              {product.name}
            </h2>

            <p className="text-slate-600 mt-2">
              Price: Rs. {product.price}
            </p>

            {editId === product.id && (
              <input
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="w-full border rounded-lg p-2 mt-3"
                placeholder="Enter new price"
              />
            )}

            {editId === product.id && (
              <button
                onClick={() => handleUpdate(product.id)}
                className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Save Changes
              </button>
            )}

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(product)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(product.id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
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

export default AdminDashBoard;
