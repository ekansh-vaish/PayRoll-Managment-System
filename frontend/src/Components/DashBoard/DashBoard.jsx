import { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [salarySlips, setSalarySlips] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      axios.get("http://localhost:8080/salary-slip", { headers }),
      axios.get("http://localhost:8080/expense", { headers })
    ])
      .then(([slipRes, expRes]) => {
        setSalarySlips(slipRes.data);
        setExpenses(expRes.data);
      })
      .catch(() => setError("Failed to load data"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="alert alert-danger text-center">{error}</div>;

  // Chart data
  const chartData = {
    labels: salarySlips.map(s => s.month),
    datasets: [
      {
        label: "Salary",
        data: salarySlips.map(s => s.amount),
        backgroundColor: "rgba(13, 110, 253, 0.7)" // Bootstrap blue
      },
      {
        label: "Expenses",
        data: expenses.map(e => e.amount),
        backgroundColor: "rgba(220, 53, 69, 0.7)" // Bootstrap red
      }
    ]
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Employee Dashboard</h1>

      {/* Salary Slips Table */}
      <div className="card mb-4">
        <div className="card-header bg-primary text-white">Salary Slips</div>
        <div className="card-body">
          <table className="table table-striped table-bordered">
            <thead className="table-light">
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

      {/* Expenses Table */}
      <div className="card mb-4">
        <div className="card-header bg-success text-white">Expenses</div>
        <div className="card-body">
          <table className="table table-striped table-bordered">
            <thead className="table-light">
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
                    <span
                      className={`badge ${
                        exp.status === "approved"
                          ? "bg-success"
                          : exp.status === "rejected"
                          ? "bg-danger"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {exp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chart Section */}
      <div className="card">
        <div className="card-header bg-info text-white">Salary vs Expenses</div>
        <div className="card-body">
          <Bar data={chartData} />
        </div>
      </div>
    </div>
  );
}
