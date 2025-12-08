import React from "react"
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import ProductForm from './components/ProductForm.jsx';
import ProductTable from './components/ProductTable.jsx';
import NavBar from './components/NavBar.jsx';
import ProductServices from './services/ProductServicesLocalStorage';
//import './App.css'; 

function App() {
  const [products, setProducts] = React.useState([]);
  const [productToEdit, setProductToEdit] = React.useState(null);

  const loadProducts = async () => {
    const data = await ProductServices.getAll();
    setProducts(data);
  };

  React.useEffect(() => {
    loadProducts();
  }, []);

  const handleSave = () => {
    loadProducts();
    setProductToEdit(null);
  };

  const handleEdit = (product) => {
    setProductToEdit(product);
  };

  const handleDelete = async (barcode) => {
    if (window.confirm("¿Estás seguro de eliminar este producto?")) {
      await ProductServices.delete(barcode);
      loadProducts();
    }
  };

  const handleCancelEdit = () => {
    setProductToEdit(null);
  };

  return (
    <>
      <NavBar />
      {/* Esta era la estructura que tenías */}
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            {/* Aquí va el formulario de registro */}
            <ProductForm
              productToEdit={productToEdit}
              onSave={handleSave}
              onCancel={handleCancelEdit}
            />
          </div>
          <div className="col-lg-7">
            {/* Aquí va la tabla con los productos */}
            <ProductTable
              products={products}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;