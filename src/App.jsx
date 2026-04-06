import Home from './pages/Home'
import { Toaster } from 'react-hot-toast'
import Cart from './components/Cart'
import ChatBot from './components/ChatBot'

function App() {
  return (
    <div className="app">
      <Toaster position="top-right" />
      <Cart />
      <Home />
      <ChatBot />
    </div>
  )
}

export default App
