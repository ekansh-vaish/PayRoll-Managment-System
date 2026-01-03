import { useEffect, useState } from "react";
import axios from "axios";

export default function EmployeeDashboard() {
const [salarySlips, setSalarySlips] = useState([]);
const [expenses, setExpenses] = useState([]);
const [description, setDescription] = useState("");
const [amount, setAmount] = useState("");


async function GetSlip() {

let res  = await axios.get("http://localhost:8080/salary-slip/getsalary", { withCredentials:true })

setSalarySlips(res.data);
}



async function GetExpense()
{
let result = await axios.get("http://localhost:8080/expense/getexpense", 
{ withCredentials:true })

setExpenses(result.data);
}

const submitExpense = async () => {
try{
 await axios.post("http://localhost:8080/expense/addexpense", { description, amount }, {  withCredentials:true});
alert("Expense submitted!");
GetExpense();
}catch(err)
{
if(err)
  {
  alert("Enter the valid value")  
  }  
}
};


const fetchSalarySlips = async () => {
const res = await axios.get(
"http://localhost:8080/salary-slip/getsalary",
{ withCredentials: true }
);
setSalarySlips(res.data);
};


useEffect(() =>
{
GetSlip();
GetExpense();
fetchSalarySlips();
},[])

return (
<div className="container mt-5">
<h1 className="text-center mb-4">Employee Dashboard</h1>

<div className="card mb-4">
<div className="card-header bg-info text-white">My Salary Slips</div>
<div className="card-body">
<table className="table table-striped table-bordered">
<thead>
<tr>
<th>Month</th>
<th>Amount</th>
</tr>
</thead>
<tbody>
{salarySlips.map(slip => (
<tr key={slip._id}>
<td>{slip.month}</td>
<td>₹{slip.amount}</td>
</tr>
))}
</tbody>
</table>
</div>
</div>

{/* Expense Form */}
<div className="card mb-4">
<div className="card-header bg-success text-white">Submit Expense</div>
<div className="card-body">
<input className="form-control mb-2" placeholder="Description" type="text" value={description} onChange={e => setDescription(e.target.value)} />
<input className="form-control mb-2" placeholder="Amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} />
<button className="btn btn-primary" onClick={submitExpense}>Submit</button>
</div>
</div>

{/* Expense History */}
<div className="card">
<div className="card-header bg-warning"><b>My Expenses</b></div>
<div className="card-body">
<table className="table table-bordered">
<thead>
<tr>
<th>Description</th>
<th>Amount</th>
<th>Status</th>
</tr>
</thead>
<tbody>
{expenses.map(exp => (
<tr key={exp._id}>
<td>{exp.description}</td>
<td>₹{exp.amount}</td>
<td>
<span className={`badge ${
exp.status === "approved" ? "bg-success" :
exp.status === "rejected" ? "bg-danger" : "bg-warning text-dark"
}`}>
{exp.status}
</span>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
</div>
);
}
