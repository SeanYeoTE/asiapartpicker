
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoaded(true);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/chat', label: 'Chat' },
    { path: '/chat-demo', label: 'AI PC Builder' },
  ];

  return (
    <header className={`py-6 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <Link to="/" className="font-bold text-white text-2xl md:text-3xl tracking-widest text-center md:text-left mb-4 md:mb-0 hover:opacity-80 transition-opacity">
            🧠 PC BUILDER
          </Link>
          
          <nav>
            <ul className="flex space-x-6 justify-center md:justify-end">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className={`text-sm font-medium transition-colors hover:text-white ${
                      location.pathname === link.path 
                        ? 'text-white border-b-2 border-white/50' 
                        : 'text-gray-300'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
