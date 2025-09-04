export const validarCampos = ({
  customerId,
  tableId,
  systemUserId,
  products,
  customerIds,
  tableIds,
  systemUserIds
}) => {
  const errores = {}

  // Validar IDs principales
  const clienteValido = customerIds.includes(parseInt(customerId))
  const mesaValida = tableIds.includes(parseInt(tableId))
  const usuarioValido = systemUserIds.includes(parseInt(systemUserId))

  if (!Number.isInteger(parseInt(customerId))) {
    errores.customerId = 'Debe ser un número entero'
  } else if (!clienteValido) {
    errores.customerId = 'ID de cliente no válido'
  }

  if (!Number.isInteger(parseInt(tableId))) {
    errores.tableId = 'Debe ser un número entero'
  } else if (!mesaValida) {
    errores.tableId = 'ID de mesa no válido'
  }

  if (!Number.isInteger(parseInt(systemUserId))) {
    errores.systemUserId = 'Debe ser un número entero'
  } else if (!usuarioValido) {
    errores.systemUserId = 'ID de usuario no válido'
  }

  // Validar productos
  products.forEach((p, index) => {
    const idValido = Number.isInteger(parseInt(p.menuItemId))
    const cantidadValida = Number.isInteger(p.quantity) && p.quantity > 0

    if (!idValido) {
      errores[`menuItemId-${index}`] = 'ID de producto inválido'
    }

    if (!cantidadValida) {
      errores[`quantity-${index}`] = 'Cantidad inválida'
    }
  })

  return errores
}