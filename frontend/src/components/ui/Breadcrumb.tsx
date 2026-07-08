import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className="flex items-center space-x-1.5 text-sm text-muted-foreground mb-4">
      <Link
        to="/"
        className="flex items-center space-x-1 hover:text-foreground transition-colors"
      >
        <Home className="h-4 w-4" />
      </Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const displayName = name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ');

        return (
          <div key={name} className="flex items-center space-x-1.5">
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/60" />
            {isLast ? (
              <span className="font-medium text-foreground select-none">
                {displayName}
              </span>
            ) : (
              <Link
                to={routeTo}
                className="hover:text-foreground transition-colors capitalize"
              >
                {displayName}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};
