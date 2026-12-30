import { RouterProvider } from "react-router"
import { Analytics } from "@vercel/analytics/react"
import { router } from "./app.routes.jsx"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import { InterviewProvider } from "./features/auth/interview/interview.context.jsx"

 function App(){
   return (
    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router={router} />
        <Analytics />
      </InterviewProvider>
    </AuthProvider>
  )
}

export default App
