
import './App.css'
import HomePage/*,{loader as homeLoader}*/ from './components/HomePage.jsx';
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import LoginPage  from './components/Login/LoginPage.jsx';
import {action as loginAction } from './components/Login/LoginAction.jsx';
import RootLayout from './components/RootLayout.jsx';
import ArticlesPage from './components/Articles/ArticlesPage.jsx';
import ErrorPage from './components/Error/ErrorPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import {action as formAction} from './components/Articles/ArticleAction.jsx';
import {loader as tableLoader} from './components/Articles/ArticleLoader.jsx';



const router=createBrowserRouter([
   
    {path:'', element: <LoginPage/>,
      action:loginAction,
    },
    {path:'/home',element: 
      <ProtectedRoute>
          <RootLayout />
      </ProtectedRoute>
    
    ,
      errorElement: <ErrorPage/>,
    children:[
        {index:true,element:<HomePage />,
          //loader:homeLoader,
        },
        {path:"articles",element:<ArticlesPage/>,
          loader:tableLoader,
          action:formAction,

        }
        
    ]
    }
    
    
])
export default function App() {
  return (
   <RouterProvider router={router}/>
  );
}
