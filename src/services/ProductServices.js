import axios from "axios";
const URL_BASE_API = "http://localhost:3000/api/products";

const ProductServices = {
  
  getAll: async () => {
    try {
      console.log("Calling getAll...");
      const response = await axios.get(URL_BASE_API + "/getAll");
      console.log("getAll response:", response.data);
      return response.data.data || response.data; 
    } catch (error) {
      console.error("Error en servicio getAll:", error);
      window.alert("Error al obtener productos: " + error.message);
      return []; 
    }
  },

  create: async (product) => {
    try {
      console.log("Calling create with:", product);
      const response = await axios.post(URL_BASE_API + "/insertOne", product);
      console.log("create response:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error en servicio create:", error);
      window.alert("Error al crear producto: " + error.message);
      return null;
    }
  },

  update: async (barcode, product) => {
    try {
      console.log("Calling update for barcode:", barcode, "with data:", product);
      const response = await axios.put(URL_BASE_API + "/updateOne/" + encodeURIComponent(barcode), product);
      console.log("update response:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error en servicio update:", error);
      window.alert("Error al actualizar producto: " + error.message);
      return null;
    }
  },

  delete: async (barcode) => {
    try {
      console.log("Calling delete for barcode:", barcode);
      const response = await axios.delete(URL_BASE_API + "/deleteOne/" + encodeURIComponent(barcode));
      console.log("delete response:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error en servicio delete:", error);
      window.alert("Error al eliminar producto: " + error.message);
      return null;
    }
  }
};

export default ProductServices;