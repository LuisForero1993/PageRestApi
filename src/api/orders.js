// hacer un fecth bien simple para obtener las tareas
// const API_URL = 'http://localhost:3000/api/orders'
const API_URL = 'https://apibackend-6y6f.onrender.com/api/orders'


//Obtener todos los datos
export const getOrders = async () => {
    try {
        const response = await fetch(API_URL,
        {
            method: "GET",
            headers: {"Content-Type": "application/json"},
        });
    if(!response.ok){
        throw new Error("No se pudo obtener la información");
    }
    const result = await response.json();
    return {data: result};
    } catch (error) {
        return Promise.reject(error);
    }
};

// Obtener un pedido por ID
export const getOrderById = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`)
    if (!res.ok) throw new Error('Pedido no encontrado')
     const result = await res.json();
    return { data: result };
  } catch (error) {
    console.error('getOrderById:', error)
    return null
  }
}

// Crear un nuevo pedido
export const createOrder = async (orderData) => {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    })
    if (!res.ok) throw new Error('Error al crear pedido')
    return true;
  } catch (error) {
    console.error('createOrder:', error)
    return null
  }
}

// Actualizar un pedido
export const updateOrder = async (id, updates) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    })
    if (!res.ok) throw new Error('Error al actualizar pedido')
    const result = await res.json();
    return { data: result };
  } catch (error) {
    console.error('updateOrder:', error)
    return null
  }
}

// Eliminar un pedido
export const deleteOrder = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
          "Content-Type": "application/json",
        },
    })
    if (!res.ok) throw new Error('Error al eliminar pedido')
    return { data: { message: "Pedido eliminado exitosamente" } };
  } catch (error) {
    
    console.error('deleteOrder:', error)
    return Promise.reject(error);
  }
}
