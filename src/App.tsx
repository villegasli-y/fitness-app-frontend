import { Login } from "@/pages/Login"
import AppBar from "@/components/appBar"

function App() {

  return (
    <div className="w-screen h-screen bg-slate-50">
      <AppBar />
      <div className="flex items-center justify-center w-full p-6 ">
        <Login />
      </div>
    </div>
  )
}

export default App
