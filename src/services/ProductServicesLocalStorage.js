const STORAGE_KEY = 'products_data'; //nombre de la libreta

const ProductServicesLocalStorage = {
  
  getAll: async () => {
    try {
      console.log("Calling getAll (LocalStorage)...");
      const storedData = localStorage.getItem(STORAGE_KEY);
      const products = storedData ? JSON.parse(storedData) : [];
      console.log("getAll response:", products);
      return products;
    } catch (error) {
      console.error("Error en servicio getAll (LocalStorage):", error);
      window.alert("Error al obtener productos del almacenamiento local: " + error.message);
      return [];
    }
  },

  create: async (product) => {
    try {
      console.log("Calling create with (LocalStorage):", product);
      const storedData = localStorage.getItem(STORAGE_KEY);
      const products = storedData ? JSON.parse(storedData) : [];
      
      // Valida si ya existe el producto y manda error po si acaso
      const exists = products.some(p => p.barcode === product.barcode);
      if (exists) {
        throw new Error("El producto con este código de barras ya existe.");
      }

      products.push(product);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
      
      console.log("create response: success");
      return { status: "success", message: "Producto creado localmente", data: product };
    } catch (error) {
      console.error("Error en servicio create (LocalStorage):", error);
      window.alert("Error al crear producto: " + error.message);
      return null;
    }
  },

  update: async (barcode, product) => {
    try {
      console.log("Calling update for barcode:", barcode, "with data:", product);
      const storedData = localStorage.getItem(STORAGE_KEY);
      let products = storedData ? JSON.parse(storedData) : [];

      const index = products.findIndex(p => p.barcode === barcode);//busca el producto
      
      if (index !== -1) {
        // Actualizar el producto manteniendo el barcode si qes que no existe
        products[index] = { ...products[index], ...product };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        
        console.log("update response: success");
        return { status: "success", message: "Producto actualizado localmente", data: products[index] };
      } else {
        throw new Error("Producto no encontrado");
      }
    } catch (error) {
      console.error("Error en servicio update (LocalStorage):", error);
      window.alert("Error al actualizar producto: " + error.message);
      return null;
    }
  },

  delete: async (barcode) => {
    try {
      console.log("Calling delete for barcode:", barcode);
      const storedData = localStorage.getItem(STORAGE_KEY);
      let products = storedData ? JSON.parse(storedData) : [];

      const initialLength = products.length;
      products = products.filter(p => p.barcode !== barcode);

      if (products.length < initialLength) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        console.log("delete response: success");
        return { status: "success", message: "Producto eliminado localmente" };
      } else {
        throw new Error("Producto no encontrado para eliminar");
      }
    } catch (error) {
      console.error("Error en servicio delete (LocalStorage):", error);
      window.alert("Error al eliminar producto: " + error.message);
      return null;
    }
  }
};

export default ProductServicesLocalStorage;
