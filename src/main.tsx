import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from './App';
import { BlogsComponent } from './components/BlogsComponent';
import { AdminComponent } from './components/AdminComponent';
import { ModeratorComponent } from './components/ModeratorComponent';

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "/blogs",
        Component: BlogsComponent
      },
      {
        path: "/admin",
        Component: AdminComponent
      },
      {
        path: "/moderator",
        Component: ModeratorComponent
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
