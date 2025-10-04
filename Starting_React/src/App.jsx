import './App.css'
import Title from './Title.jsx';
import Desc from './Description.jsx';
import ProductList from './ProductList.jsx';
import MyName from './MyName.jsx';

function App(){
  let name = "Sourav Sharma"
  return (
    <div>
      <MyName name="Sourav" color= "red" />
      <MyName name="Sourav" color= "yellow" />
      <MyName name="Sourav" color= "green" />
    </div>
    
  );
}

export default App;