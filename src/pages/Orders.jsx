import styles from "./Orders.module.css"
import { useOrders } from "../domain/useOrders";
import { getOrders } from "../api/orders";


export const Orders = () => {
  
  const {data, loading, error, setFilterStatus, modifyOrder, removeOrder } = useOrders();

  const handleFilterChange = (e) => {
    const value = e.target.value
    setFilterStatus(value === 'all' ? null : value)
  }

  const handleStatusChange = async (id, newStatus) => {
    const updated = await modifyOrder(id, {status:newStatus})
    if (updated) await getOrders()
  }

  const handleDelete = async (id) => {
    const confirm = window.confirm(`¿Eliminar el pedido #${id}?`)
    if (confirm) 
      {await removeOrder(id)}
  }

  const getStatusIcon = (status) => {
  switch (status?.toLowerCase()) {
    case 'pending':
      return { icon: '🕒', color: '#f39c12', label: 'Pendiente' }
    case 'preparing':
      return { icon: '👨‍🍳', color: '#3498db', label: 'Preparando' }
    case 'delivered':
      return { icon: '✅', color: '#2ecc71', label: 'Entregado' }
    case 'cancelled':
      return { icon: '❌', color: '#e74c3c', label: 'Cancelado' }
    default:
      return { icon: '❓', color: '#7f8c8d', label: 'Desconocido' }
  }
}



return (
    <div className={styles.model}>
      <h2 className={styles.title}>📋 Pedidos Registrados</h2>
        <label>Filtrar por estado:</label>
        <select onChange={handleFilterChange}>
          <option value="all">Todos</option>
          <option value="pending">Pendientes</option>
          <option value="preparing">En preparación</option>
          <option value="delivered">Entregados</option>
          <option value="cancelled">Cancelados</option>
        </select>
      {loading ? <p>Cargando...</p> : error ? <p>{error}</p> : (
        <div className={styles.containergral}>
          {data?.map(order => {
            
            const total = order.orderDetails.reduce((sum, item) => {
              return sum + item.menuItem.price * item.quantity
            }, 0);
            const statusInfo = getStatusIcon(order.status);
            const puedeEliminar = ['cancelled', 'delivered'].includes(order.status?.toLowerCase());

            return (
                <div key={order.id} className={styles.container}>
                  <h3>Pedido #{order.id}  
                  <span
                      className={styles.estadoIcon}
                      style={{ color: statusInfo.color }}
                      title={statusInfo.label}
                    >
                      {statusInfo.icon}
                    </span></h3>
                  <div className={styles.estado}>
                    

                    <select
                      value={order.status}
                      onChange={e => handleStatusChange(order.id, e.target.value)}
                      className={styles.estadoSelect}
                    >
                      <option value="pending">Pendiente</option>
                      <option value="preparing">Preparando</option>
                      <option value="delivered">Entregado</option>
                      <option value="cancelled">Cancelado</option>
                    </select>
                  </div>

                  <p><strong>Cliente:</strong> {order.customer?.name || 'Sin cliente'}</p>
                  <p><strong>Mesa:</strong> {order.tableId}</p>
                  <p><strong>Mesero:</strong> {order.systemUser?.name || 'Sin usuario'}</p>

                  <ul>
                    {order.orderDetails.map((item, index) => (
                      <li key={index} className={styles.itemorder}>
                        <div>{item.menuItem.name} – {item.quantity}</div>
                        <div>${(item.menuItem?.price * item.quantity).toLocaleString('es-CO')}</div>
                      </li>
                    ))}
                  </ul>

                  <p className={styles.total}><strong>Total:</strong> ${total.toLocaleString('es-CO')}</p>

                  <button
                    className={styles.deleteBtn}
                    onClick={() => puedeEliminar && handleDelete(order.id)}
                    disabled={!puedeEliminar}
                    title={puedeEliminar ? 'Eliminar pedido' : 'Solo se puede eliminar si está cancelado o entregado'}
                  >
                    {puedeEliminar ? '🔓 Eliminar' : '🔒 Eliminar'}
                  </button>

              </div>
            )
          })}
        </div>
      )}
    </div>





  );
}
