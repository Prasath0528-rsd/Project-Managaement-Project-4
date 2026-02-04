const CustomerCard = ({ customer, onDelete, onEdit }) => {
    return (
        <div className="customer-item zoom-in">
            <h3>{customer.name}</h3>
            <p>{customer.email}</p>
            <p>Status: {customer.status}</p>

            <div className="btn-row">
                <button onClick={() => onEdit(customer)}>EDIT</button>
                <button onClick={() => onDelete(customer.id)}>DELETE</button>
            </div>
        </div>
    )
}

export default CustomerCard
