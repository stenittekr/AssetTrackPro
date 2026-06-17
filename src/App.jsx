import { useState, useEffect } from "react";
import "./App.css";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [editingAssetId, setEditingAssetId] = useState(null);
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);

  const [assets, setAssets] = useState(() => {
    const saved = localStorage.getItem("assets");

    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            assetTag: "LT-1001",
            assetName: "Dell Latitude 5540",
            category: "Laptop",
            status: "Assigned",
          },
          {
            id: 2,
            assetTag: "MN-2001",
            assetName: "Dell 27 Monitor",
            category: "Monitor",
            status: "Available",
          },
          {
            id: 3,
            assetTag: "PH-3001",
            assetName: "iPhone 15",
            category: "Mobile",
            status: "Maintenance",
          },
        ];
  });

  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem("employees");

    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: "Michael Johnson",
            department: "Information Technology",
            email: "michael.johnson@company.com",
          },
          {
            id: 2,
            name: "Emily Davis",
            department: "Finance",
            email: "emily.davis@company.com",
          },
          {
            id: 3,
            name: "David Wilson",
            department: "Human Resources",
            email: "david.wilson@company.com",
          },
          {
            id: 4,
            name: "Sophia Martinez",
            department: "Operations",
            email: "sophia.martinez@company.com",
          },
          {
            id: 5,
            name: "James Anderson",
            department: "Cyber Security",
            email: "james.anderson@company.com",
          },
        ];
  });

  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem("assignments");

    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            asset: "Dell Latitude 5540",
            employee: "Michael Johnson",
            date: "2026-06-16",
          },
          {
            id: 2,
            asset: "iPhone 15",
            employee: "Emily Davis",
            date: "2026-06-15",
          },
        ];
  });

  const [assetForm, setAssetForm] = useState({
    assetTag: "",
    assetName: "",
    category: "Laptop",
    status: "Available",
  });

  const [employeeForm, setEmployeeForm] = useState({
    name: "",
    department: "",
    email: "",
  });

  const [assignmentForm, setAssignmentForm] = useState({
    assetId: "",
    employeeId: "",
  });

  useEffect(() => {
    localStorage.setItem("assets", JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  const chartData = ["Laptop", "Monitor", "Mobile", "Printer", "Server"].map(
    (category) => ({
      category,
      count: assets.filter((asset) => asset.category === category).length,
    })
  );

  const statusData = ["Assigned", "Available", "Maintenance", "Retired"].map(
    (status) => ({
      status,
      count: assets.filter((asset) => asset.status === status).length,
    })
  );

  const filteredAssets = assets.filter(
    (asset) =>
      asset.assetName.toLowerCase().includes(search.toLowerCase()) ||
      asset.assetTag.toLowerCase().includes(search.toLowerCase()) ||
      asset.category.toLowerCase().includes(search.toLowerCase()) ||
      asset.status.toLowerCase().includes(search.toLowerCase())
  );

  function handleAssetChange(e) {
    setAssetForm({
      ...assetForm,
      [e.target.name]: e.target.value,
    });
  }

  function saveAsset() {
    if (!assetForm.assetTag || !assetForm.assetName) {
      alert("Please enter asset tag and asset name");
      return;
    }

    if (editingAssetId) {
      setAssets(
        assets.map((asset) =>
          asset.id === editingAssetId
            ? {
                ...asset,
                ...assetForm,
              }
            : asset
        )
      );

      setEditingAssetId(null);
    } else {
      const newAsset = {
        id: Date.now(),
        ...assetForm,
      };

      setAssets([...assets, newAsset]);
    }

    setAssetForm({
      assetTag: "",
      assetName: "",
      category: "Laptop",
      status: "Available",
    });
  }

  function editAsset(asset) {
    setEditingAssetId(asset.id);

    setAssetForm({
      assetTag: asset.assetTag,
      assetName: asset.assetName,
      category: asset.category,
      status: asset.status,
    });

    setActivePage("Assets");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function deleteAsset(id) {
    const confirmDelete = window.confirm("Delete this asset?");

    if (!confirmDelete) return;

    setAssets(assets.filter((asset) => asset.id !== id));
  }

  function saveEmployee() {
    if (!employeeForm.name || !employeeForm.department || !employeeForm.email) {
      alert("Please fill all employee fields");
      return;
    }

    if (editingEmployeeId) {
      setEmployees(
        employees.map((employee) =>
          employee.id === editingEmployeeId
            ? {
                ...employee,
                ...employeeForm,
              }
            : employee
        )
      );

      setEditingEmployeeId(null);
    } else {
      const newEmployee = {
        id: Date.now(),
        ...employeeForm,
      };

      setEmployees([...employees, newEmployee]);
    }

    setEmployeeForm({
      name: "",
      department: "",
      email: "",
    });
  }

  function editEmployee(employee) {
    setEditingEmployeeId(employee.id);

    setEmployeeForm({
      name: employee.name,
      department: employee.department,
      email: employee.email,
    });

    setActivePage("Employees");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function deleteEmployee(id) {
    const confirmDelete = window.confirm("Delete this employee?");

    if (!confirmDelete) return;

    setEmployees(employees.filter((employee) => employee.id !== id));
  }

  function assignAsset() {
    if (!assignmentForm.assetId || !assignmentForm.employeeId) {
      alert("Please select asset and employee");
      return;
    }

    const selectedAsset = assets.find(
      (asset) => asset.id === Number(assignmentForm.assetId)
    );

    const selectedEmployee = employees.find(
      (employee) => employee.id === Number(assignmentForm.employeeId)
    );

    const newAssignment = {
      id: Date.now(),
      asset: selectedAsset.assetName,
      employee: selectedEmployee.name,
      date: new Date().toISOString().split("T")[0],
    };

    setAssignments([...assignments, newAssignment]);

    setAssets(
      assets.map((asset) =>
        asset.id === selectedAsset.id
          ? {
              ...asset,
              status: "Assigned",
            }
          : asset
      )
    );

    setAssignmentForm({
      assetId: "",
      employeeId: "",
    });
  }

  function returnAsset(assetName) {
    setAssets(
      assets.map((asset) =>
        asset.assetName === assetName
          ? {
              ...asset,
              status: "Available",
            }
          : asset
      )
    );

    alert("Asset returned successfully");
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>AssetTrack Pro</h2>

        {["Dashboard", "Assets", "Employees", "Assignments", "Reports"].map(
          (page) => (
            <button
              key={page}
              className={activePage === page ? "active" : ""}
              onClick={() => setActivePage(page)}
            >
              {page}
            </button>
          )
        )}
      </aside>

      <main className="main">
        {activePage === "Dashboard" && (
          <>
            <h1>Enterprise IT Asset Dashboard</h1>

            <div className="cards">
              <div className="card">
                <h3>Total Assets</h3>
                <p>{assets.length}</p>
              </div>

              <div className="card">
                <h3>Assigned</h3>
                <p>{assets.filter((a) => a.status === "Assigned").length}</p>
              </div>

              <div className="card">
                <h3>Available</h3>
                <p>{assets.filter((a) => a.status === "Available").length}</p>
              </div>

              <div className="card">
                <h3>Maintenance</h3>
                <p>{assets.filter((a) => a.status === "Maintenance").length}</p>
              </div>
            </div>

            <div className="chart-grid">
              <section className="table-section">
                <h2>Assets by Category</h2>

                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <XAxis dataKey="category" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#2563eb" />
                  </BarChart>
                </ResponsiveContainer>
              </section>

              <section className="table-section">
                <h2>Assets by Status</h2>

                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={statusData}>
                    <XAxis dataKey="status" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#16a34a" />
                  </BarChart>
                </ResponsiveContainer>
              </section>
            </div>
          </>
        )}

        {activePage === "Assets" && (
          <>
            <h1>Assets Management</h1>

            <section className="form-section">
              <h2>{editingAssetId ? "Edit Asset" : "Add New Asset"}</h2>

              <div className="form-row">
                <input
                  name="assetTag"
                  placeholder="Asset Tag"
                  value={assetForm.assetTag}
                  onChange={handleAssetChange}
                />

                <input
                  name="assetName"
                  placeholder="Asset Name"
                  value={assetForm.assetName}
                  onChange={handleAssetChange}
                />

                <select
                  name="category"
                  value={assetForm.category}
                  onChange={handleAssetChange}
                >
                  <option>Laptop</option>
                  <option>Monitor</option>
                  <option>Mobile</option>
                  <option>Printer</option>
                  <option>Server</option>
                </select>

                <select
                  name="status"
                  value={assetForm.status}
                  onChange={handleAssetChange}
                >
                  <option>Available</option>
                  <option>Assigned</option>
                  <option>Maintenance</option>
                  <option>Retired</option>
                </select>

                <button onClick={saveAsset}>
                  {editingAssetId ? "Update Asset" : "Add Asset"}
                </button>
              </div>
            </section>

            <section className="table-section">
              <h2>Assets Inventory</h2>

              <input
                className="search-box"
                placeholder="Search assets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Asset Tag</th>
                    <th>Asset Name</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAssets.map((asset, index) => (
                    <tr key={asset.id}>
                      <td>{index + 1}</td>
                      <td>{asset.assetTag}</td>
                      <td>{asset.assetName}</td>
                      <td>{asset.category}</td>
                      <td>{asset.status}</td>
                      <td>
                        <button onClick={() => editAsset(asset)}>Edit</button>

                        <button
                          onClick={() => deleteAsset(asset.id)}
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </>
        )}

        {activePage === "Employees" && (
          <>
            <h1>Employees</h1>

            <section className="form-section">
              <h2>{editingEmployeeId ? "Edit Employee" : "Add New Employee"}</h2>

              <div className="form-row">
                <input
                  placeholder="Full Name"
                  value={employeeForm.name}
                  onChange={(e) =>
                    setEmployeeForm({
                      ...employeeForm,
                      name: e.target.value,
                    })
                  }
                />

                <input
                  placeholder="Department"
                  value={employeeForm.department}
                  onChange={(e) =>
                    setEmployeeForm({
                      ...employeeForm,
                      department: e.target.value,
                    })
                  }
                />

                <input
                  placeholder="Email"
                  value={employeeForm.email}
                  onChange={(e) =>
                    setEmployeeForm({
                      ...employeeForm,
                      email: e.target.value,
                    })
                  }
                />

                <button onClick={saveEmployee}>
                  {editingEmployeeId ? "Update Employee" : "Add Employee"}
                </button>
              </div>
            </section>

            <section className="table-section">
              <h2>Employee Directory</h2>

              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Email</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee, index) => (
                    <tr key={employee.id}>
                      <td>{index + 1}</td>
                      <td>{employee.name}</td>
                      <td>{employee.department}</td>
                      <td>{employee.email}</td>
                      <td>
                        <button onClick={() => editEmployee(employee)}>Edit</button>

                        <button
                          className="delete-btn"
                          onClick={() => deleteEmployee(employee.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </>
        )}

        {activePage === "Assignments" && (
          <>
            <h1>Asset Assignments</h1>

            <section className="form-section">
              <h2>Assign Asset</h2>

              <div className="form-row">
                <select
                  value={assignmentForm.assetId}
                  onChange={(e) =>
                    setAssignmentForm({
                      ...assignmentForm,
                      assetId: e.target.value,
                    })
                  }
                >
                  <option value="">Select Asset</option>
                  {assets.map((asset) => (
                    <option key={asset.id} value={asset.id}>
                      {asset.assetName} - {asset.status}
                    </option>
                  ))}
                </select>

                <select
                  value={assignmentForm.employeeId}
                  onChange={(e) =>
                    setAssignmentForm({
                      ...assignmentForm,
                      employeeId: e.target.value,
                    })
                  }
                >
                  <option value="">Select Employee</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name}
                    </option>
                  ))}
                </select>

                <button onClick={assignAsset}>Assign Asset</button>
              </div>
            </section>

            <section className="table-section">
              <h2>Assignment History</h2>

              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Asset</th>
                    <th>Employee</th>
                    <th>Assigned Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {assignments.map((assignment, index) => (
                    <tr key={assignment.id}>
                      <td>{index + 1}</td>
                      <td>{assignment.asset}</td>
                      <td>{assignment.employee}</td>
                      <td>{assignment.date}</td>
                      <td>
                        <button onClick={() => returnAsset(assignment.asset)}>
                          Return
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </>
        )}

        {activePage === "Reports" && (
          <>
            <h1>Reports</h1>

            <section className="table-section">
              <h2>Asset Summary Report</h2>

              <p>Total Assets: {assets.length}</p>
              <p>
                Assigned Assets:{" "}
                {assets.filter((a) => a.status === "Assigned").length}
              </p>
              <p>
                Available Assets:{" "}
                {assets.filter((a) => a.status === "Available").length}
              </p>
              <p>
                Maintenance Assets:{" "}
                {assets.filter((a) => a.status === "Maintenance").length}
              </p>
              <p>
                Retired Assets:{" "}
                {assets.filter((a) => a.status === "Retired").length}
              </p>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;