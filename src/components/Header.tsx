
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoaded(true);
  }, []);

  // Navigation links
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/chat', label: 'Chat' },
    { path: '/chat-demo', label: 'AI PC Builder' },
  ];

  return (
    <header className={`py-6 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <h1 className="font-bold text-white text-3xl md:text-4xl tracking-widest text-center md:text-left mb-4 md:mb-0" style={{ fontFamily: 'Arial', letterSpacing: '0.2em' }}>
            PC BUILDER PRO
          </h1>
          
          <nav>
            <ul className="flex space-x-6 justify-center md:justify-end">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      location.pathname === link.path 
                        ? 'text-white border-b-2 border-primary' 
                        : 'text-muted-foreground'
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
