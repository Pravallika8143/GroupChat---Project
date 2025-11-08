import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { io } from 'socket.io-client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Groupchat from './Groupchat.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import PersonalChat from './PersonalChat.jsx'
export let socket = io("http://localhost:4100");
const router = createBrowserRouter([
  {
    path:"/",
    element:<App></App>,
    children:[
      {
        path:"/groupchat",
        element:<Groupchat></Groupchat>
      },
      {
        path:"/personalchat/:socid/:uname",
        element:<PersonalChat></PersonalChat>
      }
    ],
  },
]);
createRoot(document.getElementById("root")).render(
<Provider store = {store}>
  <RouterProvider router={router} />
  </Provider>);
