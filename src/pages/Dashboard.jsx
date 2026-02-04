import { useState } from "react"
import CustomerForm from "../components/CustomerForm"
import CustomerCard from "../components/CustomerCard"
import CustomerTable from "../components/CustomerTable"

const initialCustomers = [
    { id: 1, name: "Customer A", email: "a@mail.com", status: "ACTIVE" },
    { id: 2, name: "Customer B", email: "b@mail.com", status: "PENDING" },
    { id: 3, name: "Customer C", email: "c@mail.com", status: "COMPLETED" },
]

const Dashboard = () => {
    const [customers, setCustomers] = useState(initialCustomers)
    const [editing, setEditing] = useState(null)

    const addCustomer = (customer) => {
        setCustomers([...customers, customer])
    }

    const updateCustomer = (updated) => {
        setCustomers(customers.map(c => c.id === updated.id ? updated : c))
        setEditing(null)
    }

    const deleteCustomer = (id) => {
        setCustomers(customers.filter(c => c.id !== id))
    }

    return (
        <div className="center-box fade-in">
            <h1>CUSTOMER PROJECT DASHBOARD</h1>

            <CustomerForm
                onAdd={addCustomer}
                onUpdate={updateCustomer}
                editingCustomer={editing}
            />

            <h2>PROJECT CARDS</h2>
            <div className="customer-list">
                {customers.map(c => (
                    <CustomerCard
                        key={c.id}
                        customer={c}
                        onDelete={deleteCustomer}
                        onEdit={setEditing}
                    />
                ))}
            </div>

            <h2>PROJECT TABLE</h2>
            <CustomerTable
                customers={customers}
                onDelete={deleteCustomer}
                onEdit={setEditing}
            />
        </div>
    )
}

export default Dashboard
