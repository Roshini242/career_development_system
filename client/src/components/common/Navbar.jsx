import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiLogOut, FiSettings } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary">
              CareerDev
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <Link to="/careers" className="text-gray-700 hover:text-primary px-3 py-2">
                Careers
              </Link>
              {user && (
                <>
                  <Link to="/dashboard" className="text-gray-700 hover:text-primary px-3 py-2">
                    Dashboard
                  </Link>
                  <Link to="/resources" className="text-gray-700 hover:text-primary px-3 py-2">
                    Resources
                  </Link>
                  <Link to="/assessments" className="text-gray-700 hover:text-primary px-3 py-2">
                    Assessments
                  </Link>
                  <Link to="/goals" className="text-gray-700 hover:text-primary px-3 py-2">
                    Goals
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center">
            {user ? (
              <div className="flex items-center space-x-4">
                {isAdmin && (
                  <Link to="/admin" className="text-gray-700 hover:text-primary">
                    Admin
                  </Link>
                )}
                <Link to="/profile" className="text-gray-700 hover:text-primary">
                  <FiUser className="w-6 h-6" />
                </Link>
                <Link to="/settings" className="text-gray-700 hover:text-primary">
                  <FiSettings className="w-6 h-6" />
                </Link>
                <button onClick={handleLogout} className="text-gray-700 hover:text-danger">
                  <FiLogOut className="w-6 h-6" />
                </button>
              </div>
            ) : (
              <div className="space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-primary">
                  Login
                </Link>
                <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-600">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;