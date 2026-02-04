const CustomerTable = ({ customers, onDelete, onEdit }) => {
    return (
        <table className="customer-table fade-in">
            <thead>
                <tr>
                    <th>Customer</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {customers.map(c => (
                    <tr key={c.id}>
                        <td>{c.name}</td>
                        <td>{c.email}</td>
                        <td>{c.status}</td>
                        <td>
                            <button onClick={() => onEdit(c)}>EDIT</button>
                            <button onClick={() => onDelete(c.id)}>DELETE</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default CustomerTable
