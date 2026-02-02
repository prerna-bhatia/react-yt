

const Navbar = ({ setSearch, setAddUser, setView, resetForm }) => {

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <a className="navbar-brand" href="#">Navbar</a>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav mr-auto">

          <li className="nav-item dropdown">
            <button
              className="nav-link dropdown-toggle btn btn-link"
              id="navbarDropdown"
              data-bs-toggle="dropdown"
            >
              Dropdown
            </button>

            <div className="dropdown-menu">
               <button
      type="button"
    className="dropdown-item"
    onClick={() => setView("list")}
  >
    Users List
  </button>
              <button
                type="button"
                className="dropdown-item"
                onClick={()=> {
                  setView("add");
                resetForm();}}
              >
                Add User
              </button>
            </div>
          </li>

        </ul>

        <form className="form-inline" onSubmit={handleSubmit}>
          <input
            type="search"
            className="form-control mr-2"
            placeholder="Search"
            onChange={(e) =>
              setSearch(e.target.value.toLowerCase())
            }
          />
          <button className="btn btn-outline-success">
            Search
          </button>
        </form>
      </div>
    </nav>
  );
};

export default Navbar;