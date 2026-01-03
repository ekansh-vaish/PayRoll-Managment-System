import { useEffect, useState } from "react";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

export default function AdminDashboard() {
const [expenses, setExpenses] = useState([]);
const [month, setMonth] = useState("");
const [amount, setAmount] = useState("");
const [employeeId, setEmployeeId] = useState("");
const [show, setShow] = useState(false);

const handleClose = () => setShow(false);
const handleShow = (empId) => {
setEmployeeId(empId);
setShow(true);
};

/* ================= FETCH ================= */

const fetchAllExpenses = async () => {
const res = await axios.get(
"http://localhost:8080/expense/allexpense",
{ withCredentials: true }
);
setExpenses(res.data);
};

useEffect(() => {
fetchAllExpenses();

}, []);

/* ================= ACTIONS ================= */

const createSalarySlip = async () => {
await axios.post(
`http://localhost:8080/salary-slip/addsalary/${employeeId}`,
{ month, amount },
{ withCredentials: true }
);

alert("Salary slip created successfully");
handleClose();
setMonth("");
setAmount("");
};

const updateExpenseApprovalStatus = async (expenseId, status) => {
await axios.put(
`http://localhost:8080/expense/edit/${expenseId}`,
{ status },
{ withCredentials: true }
);

alert(`Expense ${status}`);
fetchAllExpenses();
};

/* ================= UI ================= */

return (
<div className="container mt-5">
<h1 className="text-center mb-4">Admin Dashboard</h1>

<div className="card">
<div className="card-header bg-warning">Employee Expenses</div>
<div className="card-body">
<table className="table table-bordered">
<thead>
<tr>
<th>Description</th>
<th>Amount</th>
<th>Status</th>
<th>Action</th>
<th>Create Slip</th>
</tr>
</thead>
<tbody>
{expenses.map((exp) => (
<tr key={exp._id}>
<td>{exp.description}</td>
<td>₹{exp.amount}</td>
<td>{exp.status}</td>
<td>
<button
className="btn btn-sm btn-success me-2"
onClick={() =>
updateExpenseApprovalStatus(exp._id, "approved")
}
>
Approve
</button>
<button
className="btn btn-sm btn-danger"
onClick={() =>
updateExpenseApprovalStatus(exp._id, "rejected")
}
>
Reject
</button>
</td>
<td>
<button
className="btn btn-sm btn-primary"
onClick={() => handleShow(exp.employeeId._id)}
>
Create Slip
</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>

{/* Salary Modal */}
<Modal show={show} onHide={handleClose}>
<Modal.Header closeButton>
<Modal.Title>Create Salary Slip</Modal.Title>
</Modal.Header>
<Modal.Body>
<input
className="form-control mb-2"
placeholder="Month"
value={month}
onChange={(e) => setMonth(e.target.value)}
/>
<input
type="number"
className="form-control mb-2"
placeholder="Amount"
value={amount}
onChange={(e) => setAmount(Number(e.target.value))}
/>
</Modal.Body>
<Modal.Footer>
<Button variant="secondary" onClick={handleClose}>
Close
</Button>
<Button variant="success" onClick={createSalarySlip}>
Save Slip
</Button>
</Modal.Footer>
</Modal>
</div>
);
}
