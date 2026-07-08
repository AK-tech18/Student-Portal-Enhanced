import { Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from './Button';

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center space-x-1 border rounded-lg p-1 bg-muted/20 select-none">
      <Button
        variant={theme === 'light' ? 'secondary' : 'ghost'}
        size="icon"
        className="h-8 w-8 rounded-md"
        onClick={() => setTheme('light')}
        title="Light Mode"
      >
        <Sun className="h-4 w-4" />
      </Button>
      <Button
        variant={theme === 'dark' ? 'secondary' : 'ghost'}
        size="icon"
        className="h-8 w-8 rounded-md"
        onClick={() => setTheme('dark')}
        title="Dark Mode"
      >
        <Moon className="h-4 w-4" />
      </Button>
      <Button
        variant={theme === 'system' ? 'secondary' : 'ghost'}
        size="icon"
        className="h-8 w-8 rounded-md"
        onClick={() => setTheme('system')}
        title="System Mode"
      >
        <Laptop className="h-4 w-4" />
      </Button>
    </div>
  );
};
