export default function DataTable({ label, columns, rows, className = '' }) {
  return (
    <div className={`table-scroll ${className}`.trim()} role="region" aria-label={label} tabIndex="0">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th scope="col" key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th scope="row" key={`${row[0]}-${index}`}>{cell}</th>
                ) : (
                  <td key={`${row[0]}-${index}`}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
