import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'
import CustomHeader from './components/elements/CustomHeader'
import { MainRouter } from './components/mappers/MainRouter'

function App() {
  return (
    <>
      <div className="page">
        <CustomHeader/>
        <div className="content">
          <MainRouter/>
        </div>
      </div>
    </>
  )
}

export default App
