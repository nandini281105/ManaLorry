import React from "react";
import "./DataTable.css";

const DataTable = ({
  columns,
  data,
  onActionClick,
  searchPlaceholder = "Search...",
}) => (
  <div className="data-table-wrapper">
    <div className="mb-3">
      <input type="text" className="form-control" placeholder={searchPlaceholder} />
    </div>
    <table className="table table-hover table-responsive">
      <thead className="table-light">
        <tr>
          {columns.map((col) => (
            <th key={col.accessor}>{col.Header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {columns.map((col) => (
              <td key={col.accessor}>{row[col.accessor]}</td>
            ))}
            {onActionClick && (
              <td>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => onActionClick(row)}
                >
                  View
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
    {/* Pagination placeholder */}
    <nav aria-label="Page navigation">
      <ul className="pagination justify-content-center">
        <li className="page-item disabled"><button className="page-link">Prev</button></li>
        <li className="page-item active"><button className="page-link">1</button></li>
        <li className="page-item"><button className="page-link">2</button></li>
        <li className="page-item"><button className="page-link">3</button></li>
        <li className="page-item"><button className="page-link">Next</button></li>
      </ul>
    </nav>
  </div>
);

export default DataTable;
