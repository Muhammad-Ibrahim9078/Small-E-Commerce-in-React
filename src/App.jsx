import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AuthProvider from './components/AuthProvider';
import NotFound from './components/NotFound';
import AddToCard from './pages/AddToCard';
import { counterCountext } from './config/Context';
import { useState } from 'react';

function App() {
  const [dataSave, setDataSave] = useState([]); // global cart state

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthProvider />,
      children: [
        { path: "/", element: <SignUp /> },
        { path: "/signup", element: <SignUp /> },
        { path: "/login", element: <Login /> },
        { path: "/dashboard", element: <Dashboard /> },
        { path: "/addtocard", element: <AddToCard /> },
        { path: "*", element: <NotFound /> },
      ]
    }
  ]);

  return (
    <counterCountext.Provider value={{ dataSave, setDataSave }}>
      <RouterProvider router={router} />
    </counterCountext.Provider>
  )
}

export default App;
