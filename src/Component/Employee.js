
import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';

function Employee() {
  const [searchText, setSearchText] = useState('');

  const [employees] = useState([
    { id: 1, name: 'Divyata Rathivadekar', designation: 'Software Engineer', department: 'IT' },
    { id: 2, name: 'Rupesh Mahajan', designation: 'Senior Software Engineer', department: 'IT' },
    { id: 3, name: 'Kiran Borkar', designation: 'Software Engineer', department: 'IT' },
    { id: 4, name: 'Sushant Waghulde', designation: 'Senior Software Engineer', department: 'IT' },
    { id: 5, name: 'Priya Sharma', designation: 'QA Engineer', department: 'Testing' },
    { id: 6, name: 'Rahul Patil', designation: 'Automation Tester', department: 'Testing' },
    { id: 7, name: 'Neha Deshmukh', designation: 'HR Executive', department: 'HR' },
    { id: 8, name: 'Amit Kulkarni', designation: 'Senior QA Analyst', department: 'Testing' },
    { id: 9, name: 'Sneha Joshi', designation: 'Recruitment Specialist', department: 'HR' },
    { id: 10, name: 'Vikram More', designation: 'Frontend Developer', department: 'IT' },
    { id: 11, name: 'Anjali Rao', designation: 'HR Manager', department: 'HR' },
    { id: 12, name: 'Nikhil Shinde', designation: 'Software Test Engineer', department: 'Testing' },
  ]);

  const [filteredEmployees, setFilteredEmployees] = useState(employees);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(2);

  // Calculate pagination values
  const totalPages = Math.ceil(filteredEmployees.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const currentEmployees = filteredEmployees.slice(
    startIndex,
    endIndex
  );

  // Search employees
  const handleSearch = () => {
    const search = searchText.trim().toLowerCase();

    const result = employees.filter((emp) =>
      emp.id.toString().includes(search) ||
      emp.name.toLowerCase().includes(search) ||
      emp.designation.toLowerCase().includes(search) ||
      emp.department.toLowerCase().includes(search)
    );

    setFilteredEmployees(result);
    setCurrentPage(1);
  };

  // Reset search
  const handleReset = () => {
    setSearchText('');
    setFilteredEmployees(employees);
    setCurrentPage(1);
  };

  // Handle page size changes
  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  // Keep current page valid if the number of pages changes
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Download employee data as Excel
   const handleDownloadExcel = () => {
    if (filteredEmployees.length === 0) {
        alert('No employee data available to download.');
        return;
    }

    const excelData = filteredEmployees.map((emp) => ({
        ID: emp.id,
        Name: emp.name,
        Designation: emp.designation,
        Department: emp.department
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);

    worksheet['!cols'] = [
        { wch: 10 },
        { wch: 30 },
        { wch: 30 },
        { wch: 20 }
    ];

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        'Employees'
    );

    XLSX.writeFile(workbook, 'Employee_Details.xlsx');
};

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Employee Details</h2>

      {/* Search Section */}
      <div className="row mb-3">
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Search by ID, name, designation..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearch();
            }}
          />
        </div>

        <div className="col-auto mt-2 mt-md-0">
          <button
            className="btn btn-primary me-2"
            onClick={handleSearch}
          >
            Search
          </button>

          <button
            className="btn btn-secondary  me-2"
            onClick={handleReset}
          >
            Reset
          </button>
           <button
            className="btn btn-success"
            onClick={handleDownloadExcel}
            >
            Download Excel
            </button>
        </div>
      </div>

      {/* Employee Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Department</th>
            </tr>
          </thead>

          <tbody>
            {currentEmployees.length > 0 ? (
              currentEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.designation}</td>
                  <td>{emp.department}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Section */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-3">

        {/* Page Size Dropdown */}
        <div className="d-flex align-items-center gap-2">
          <label htmlFor="pageSize">Rows per page:</label>

          <select
            id="pageSize"
            className="form-select"
            style={{ width: '80px' }}
            value={pageSize}
            onChange={handlePageSizeChange}
          >
            <option value={2}>2</option>
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </div>

        {/* Page Information */}
        <div>
          Showing {filteredEmployees.length === 0 ? 0 : startIndex + 1}
          {' - '}
          {Math.min(endIndex, filteredEmployees.length)}
          {' of '}
          {filteredEmployees.length} employees
        </div>

        {/* Pagination Buttons */}
        <nav aria-label="Employee pagination">
          <ul className="pagination mb-0">

            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button
                className="page-link"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>
            </li>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <li
                key={page}
                className={`page-item ${currentPage === page ? 'active' : ''}`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              </li>
            ))}

            <li className={`page-item ${currentPage === totalPages || totalPages === 0 ? 'disabled' : ''}`}>
              <button
                className="page-link"
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </li>

          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Employee;
