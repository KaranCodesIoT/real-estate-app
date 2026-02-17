import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { JobsProvider } from "./context/JobsContext"
import { UserProvider } from "./context/UserContext";
import { MessagesProvider } from "./context/MessagesContext";
import { FollowProvider } from "./context/FollowContext";


import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
<UserProvider>
  <JobsProvider>
    <MessagesProvider>
      <FollowProvider>
        <App />
      </FollowProvider>
    </MessagesProvider>
  </JobsProvider>
</UserProvider>




)
