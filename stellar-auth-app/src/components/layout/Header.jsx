const Header = () => {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <header>
      <h2>Stellar App</h2>
      <button onClick={handleLogout}>Logout</button>
    </header>
  );
};

export default Header;