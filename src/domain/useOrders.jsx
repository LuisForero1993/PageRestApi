import { useEffect, useState } from "react";
import { getOrders, createOrder, updateOrder, deleteOrder } from "../api/orders";
import Swal from "sweetalert2"


export const useOrders = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState(null)

///////////////////////////////////////////////////////////////////////////////////////////////////////

  const getOrden = async () => {
    setLoading(true);
    try {
    const response=await getOrders();
    const datos = Array.isArray(response.data) ? response.data : response.datos ?? []
    const filtered = filterStatus
    ? datos.filter(order => order.status.toLowerCase() === filterStatus.toLowerCase())
    : datos
    setData(filtered);
    setError(null);
    } catch (err) {
      console.error('getOrden:',err)
      setError('Error loading orders');
    } finally {
        setLoading(false);
    }
  };
  
  useEffect(()=>{
    getOrden()
  }, [filterStatus]);

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const addOrder = async (orderData) => {
    try {
      await createOrder(orderData)
      return true
    } catch (err) {
      console.error('addOrder error:', err)
      return null
    }
  }

  /////////////////////////////////////////////////////////////
  const modifyOrder = async (id, updates) => { //Revisada OK "Modifica el estado de la orden"
    try {
      await updateOrder(id, updates);
      getOrden();      
    } catch (err) {
      console.error('modifyOrder error:', err)
      return null
    }
  }
////////////////////////////////////////////////////////


  const removeOrder = async (id) => {
    try {
      await deleteOrder(id);
      getOrden(); 
    } catch (err) {
      console.error('removeOrder error:', err)
      return null
    }
  }


  return{ data, loading, error, setFilterStatus, addOrder, getOrden, modifyOrder, removeOrder}

};

