import styles from "./NewOrder.module.css"

import { useState } from 'react'
import { useOrders } from "../domain/useOrders";
// import { getOrders } from "../api/orders";


export const NewOrder =() => {
  const { addOrder } = useOrders()

  const [customerId, setCustomerId] = useState('')
  const [tableId, setTableId] = useState('')
  const [systemUserId, setSystemUserId] = useState('')
  const [products, setProducts] = useState([])

  const handleAddProduct = () => {
    setProducts([...products, { menuItemId: '', quantity: 1 }])
  }

  const handleProductChange = (index, field, value) => {
    const updated = [...products]
    updated[index][field] = field === 'quantity' ? parseInt(value) : value
    setProducts(updated)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!customerId || !tableId || !systemUserId || products.length === 0) {
      alert('Completa todos los campos antes de enviar el pedido')
      return
    }

    const orderData = {
      customerId: parseInt(customerId),
      tableId: parseInt(tableId),
      systemUserId: parseInt(systemUserId),
      //status: 'pending',
      products: products.map(p => ({
      menuItemId: parseInt(p.menuItemId),
      quantity: parseInt(p.quantity)
      }))
    }


    const created = await addOrder(orderData)
    if (created === true) {
      alert(`✅ Pedido #${created.id} creado exitosamente`)
      setCustomerId('')
      setTableId('')
      setSystemUserId('')
      setProducts([])
    }
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>🆕 Crear nuevo pedido</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label>Cliente:</label>
        <input
          type="number"
          value={customerId}
          onChange={e => setCustomerId(e.target.value)}
          placeholder="ID del cliente"
        />


        <label>Mesa:</label>
        <input
          type="number"
          value={tableId}
          onChange={e => setTableId(e.target.value)}
          placeholder="ID de la mesa"
        />


        <label>Usuario del sistema:</label>
        <input
          type="number"
          value={systemUserId}
          onChange={e => setSystemUserId(e.target.value)}
          placeholder="ID del usuario"
        />


        <h3>Productos:</h3>
        {products.map((item, index) => (
          <div key={index} className={styles.productRow}>
            <input
              type="number"
              placeholder="ID del producto"
              value={item.menuItemId}
              onChange={e => handleProductChange(index, 'menuItemId', e.target.value)}
            />

            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={e => handleProductChange(index, 'quantity', e.target.value)}             
            />

          </div>
        ))}

        <button type="button" onClick={handleAddProduct}>➕ Agregar producto</button>
        <button type="submit">✅ Confirmar pedido</button>
      </form>
    </div>
  )
}