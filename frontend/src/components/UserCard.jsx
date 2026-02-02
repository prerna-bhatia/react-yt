const UserCard = ({ user, onEdit, onDelete }) => {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5 className="mb-0">{user.name}</h5>
          <small className="text-muted">{user.email}</small>
        </div>

        <div>
          <button
            className="btn btn-outline-primary btn-sm me-2"
            onClick={() => onEdit(user)}
          >
            Edit
          </button>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => onDelete(user)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
