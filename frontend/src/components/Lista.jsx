import "./Lista.css";

/**
 * Componente genérico de lista/tabla reutilizable.
 * @param {string} titulo - Título de la sección (ej: "Próximos vencimientos")
 * @param {Array<{ key: string, label: string, render?: (item: any) => React.ReactNode }>} columnas
 * @param {Array<object>} items - Arreglo de registros a mostrar
 * @param {string} emptyMessage - Texto cuando no hay elementos
 * @param {React.ReactNode} action - Botón o enlace opcional en la cabecera (ej: "Ver todos")
 */
function Lista({
  titulo,
  columnas = [],
  items = [],
  emptyMessage = "No hay registros para mostrar.",
  action = null,
}) {
  return (
    <section className="lista-card">
      <div className="lista-card__header">
        <h2 className="lista-card__titulo">{titulo}</h2>
        {action && <div className="lista-card__action">{action}</div>}
      </div>

      {items.length === 0 ? (
        <p className="lista-card__vacio">{emptyMessage}</p>
      ) : (
        <div className="lista-card__tabla-wrapper">
          <table className="lista-tabla">
            <thead>
              <tr>
                {columnas.map((col) => (
                  <th key={col.key}>{col.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={item.id ?? idx}>
                  {columnas.map((col) => (
                    <td key={col.key}>
                      {col.render ? col.render(item) : item[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Lista;