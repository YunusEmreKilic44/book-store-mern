import "./App.css";
import { Outlet } from "react-router-dom";
const App = () => {
  return (
    <div>
      <nav>Navbar</nav>
      <main className="min-h-screen max-w-screen-2xl mx-auto px-4 py-6 font-primary">
        <Outlet />
      </main>
      <footer>Footer</footer>
    </div>
  );
};

export default App;
