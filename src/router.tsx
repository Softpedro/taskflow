import { createBrowserRouter } from "react-router-dom";
// import AdminPanel from "./pages/AdminPanel";
import { AppLayout } from "./layouts/AppLayout";
import { Board } from "./pages/Board";
import { TaskDetail } from "./pages/TaskDetail";
import { NotFound } from "./pages/NotFound";
import { lazy, Suspense } from "react";
import { ErrorPage } from "./pages/ErrorPage";
import { Stats } from "./pages/Stats";
import { Login } from "./pages/Login";
import { RequireRole } from "./auth/guards";
import { CompilerDemo } from './pages/CompilerDemo'

const AdminPanel = lazy(() => import('./pages/AdminPanel'))


export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Board />
      },
      {
        path: 'login',
        element: <Login />
      },
      {
        element: <RequireRole role="admin" />,
        children: [
          {
  
            path: 'admin',
            element: (
              <Suspense fallback={<p>cargando panel ....</p>}>
                <AdminPanel />
              </Suspense>
            )
          },
        ]
      },
      
      {
        path: 'task/:id',
        element: <TaskDetail />
      },
      {
        path: 'stats',
        element: <Stats />
      },
      {
        path: 'compiler',
        element: <CompilerDemo />
      },
      {
        path: '*',
        element: <NotFound />
      }
    ]
  }
])