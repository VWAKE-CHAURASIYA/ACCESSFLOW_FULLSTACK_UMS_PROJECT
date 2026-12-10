import {Toaster} from 'react-hot-toast'
import GlobalRouter from './routes';
//STEP 69: IMPLEMENT THE GOLBAL ROUTER HERE ON TEH APP.TSX PAGE: 

const App = () => {
  return (
    <div>
      <GlobalRouter/>
      <Toaster/>
    </div>
  )
}

export default App;