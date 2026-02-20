import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";

import {
  fetchAllProducts,
  createProduct,
  editProduct,
  deleteProduct
} from "../../services/adminProduct.api";

import type { Product } from "../../types/product.types";

const AdminProductList = () => {
  // ---------------- STATE ----------------
  const [products, setProducts] = useState<Product[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0
  });

  // ---------------- FETCH ----------------
  const loadProducts = async () => {
    const res = await fetchAllProducts();
    setProducts(res.data.products);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // ---------------- RESET ----------------
  const resetForm = () => {
    setFormData({ name: "", description: "", price: 0 });
    setImageFile(null); 
    setSelectedProduct(null);
  };

  // ---------------- CREATE ----------------
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", String(formData.price));

    if (imageFile) {
      data.append("image", imageFile);
    }

    await createProduct(data);
    setShowCreate(false);
    resetForm();
    loadProducts();
  };


  // ---------------- OPEN EDIT ----------------
  const openEditModal = (product: Product) => {
    setSelectedProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price
    });
    setShowEdit(true);
  };

  // ---------------- UPDATE ----------------
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", String(formData.price));

    if (imageFile) {
      data.append("image", imageFile);
    }

    await editProduct(selectedProduct._id, data);

    setShowEdit(false);
    resetForm();
    loadProducts();
  };

  // ---------------- DELETE ----------------
  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this product?")) return;

    await deleteProduct(id);
    loadProducts();
  };

  return (
    <>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <h2>Admin Products</h2>
        <Button onClick={() => setShowCreate(true)}>
          + Create Product
        </Button>
      </div>

      {/* PRODUCT LIST */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: 20,
          marginTop: 20
        }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            style={{
              border: "1px solid #ddd",
              padding: 15,
              borderRadius: 8
            }}
          >
            {product.image && (
              <img
                src={`http://localhost:9353${product.image}`}
                alt={product.name}
                style={{
                  width: "100%",
                  height: 150,
                  objectFit: "contain",
                  borderRadius: 6,
                  marginBottom: 10
                }}
              />
            )}

            <h5>{product.name}</h5>
            <p>{product.description}</p>
            <b>₹ {product.price}</b>

            <div style={{ marginTop: 10 }}>
              <Button
                size="sm"
                variant="light"
                onClick={() => openEditModal(product)}
              >
                <FontAwesomeIcon icon={faPenToSquare} />
              </Button>{" "}
              <Button
                size="sm"
                variant="light"
                onClick={() => handleDelete(product._id)}
              >
                <FontAwesomeIcon icon={faTrash} />
              </Button>
            </div>
          </div>
        ))}
      </div>

      
      {/* <Modal show={showCreate} onHide={() => setShowCreate(false)} centered>
        <Modal.Header>
          <Modal.Title>Create Product</Modal.Title>
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={() => setShowCreate(false)}
          >
            Cancel
          </Button>
        </Modal.Header>

        <Modal.Body>
          <form
            onSubmit={handleCreate}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                e.target.files && setImageFile(e.target.files[0])
              }
            />

            <input
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <input
              placeholder="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value
                })
              }
            />

            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: Number(e.target.value)
                })
              }
            />

            <Button type="submit">Create</Button>
          </form>
        </Modal.Body>
      </Modal> */}

{/* CREATE MODAL */}
{showCreate && (
  <>
    {/* MODAL */}
    <div className="modal show d-block" tabIndex={-1}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          {/* HEADER */}
          <div className="modal-header">
            <h2 className="modal-title">Create Product</h2>

      
          </div>

          {/* BODY */}
          <div className="modal-body">
            <form
              onSubmit={handleCreate}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12
              }}
            >
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  e.target.files && setImageFile(e.target.files[0])
                }
              />

              <input
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value
                  })
                }
              />

              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: Number(e.target.value)
                  })
                }
              />

              {/* FOOTER BUTTONS */}
              <div className="d-flex justify-content-end gap-2 mt-3">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowCreate(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>

    {/* BACKDROP */}
    <div className="modal-backdrop fade show"></div>
  </>
)}



      
      
      {/* <Modal show={showEdit} onHide={() => setShowEdit(false)} centered style={{marginRight:"20px"}}>
        <Modal.Header style={{margin:" 30px"}}>
          <Modal.Title>Edit Product</Modal.Title>
           <Button variant="secondary" onClick={() => setShowEdit(false)}>
            Cancel
          </Button>
        </Modal.Header>

        <Modal.Body>
          <form
            onSubmit={handleUpdate}
            style={{ display: "flex", flexDirection: "column", gap: 12,padding:'  30px'}}
          >
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                e.target.files && setImageFile(e.target.files[0])
              }
            />

            <input
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <input
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value
                })
              }
            />

            <input
              type="number"
              value={formData.price}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: Number(e.target.value)
                })
              }
            />

            <Button type="submit">Update</Button>
          </form>
        </Modal.Body>
      </Modal> */}


{/* EDIT MODAL */}
{ showEdit && (
  <>
    <div className="modal show d-block" tabIndex={-1}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          {/* HEADER */}
          <div className="modal-header">
            <h2 className="modal-title">Edit Product</h2>


          </div>

          {/* BODY */}
          <div className="modal-body">
            <form
              onSubmit={handleUpdate}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                padding: "30px"
              }}
            >
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  e.target.files && setImageFile(e.target.files[0])
                }
              />

              <input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value
                  })
                }
              />

              <input
                type="number"
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: Number(e.target.value)
                  })
                }
              />

              {/* FOOTER BUTTONS */}
              <div className="d-flex justify-content-end gap-2 mt-3">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowEdit(false)}
                >
                  Close
                </button>

                <button type="submit" className="btn btn-primary">
                  Update
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>

    {/* BACKDROP */}
    <div className="modal-backdrop fade show"></div>
  </>
)}











    </>
  );
};

export default AdminProductList;
