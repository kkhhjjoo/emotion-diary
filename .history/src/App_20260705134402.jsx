
import './App.css';
import { Route, Routes, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import New from './pages/New';
import Diary from './pages/Diary';
import NotFound from './pages/NotFound';

import emotion1 from './assets/emotion1.png';
import emotion2 from './assets/emotion2.png';
import emotion3 from './assets/emotion3.png';
import emotion4 from './assets/emotion4.png';
import emotion5 from './assets/emotion5.png';


//1. "/": 모든 일기를 조회하는 HOME 페이지
//2. "/new": 새로운 일기를 작성하는 New 페이지
//3. "/diary": 일기를 상세히 조회하는 Diary 페이지
function App() {
  const nav = useNavigate();

  const onClickButton = () => { 
    nav('/new');
  }
  return (
    <>
      <div>
        <img src={emotion1} alt="emotion1" />
        <img src={emotion2} alt="emotion2" />
        <img src={emotion3} alt="emotion3" />
        <img src={emotion4} alt="emotion4" />
        <img src={emotion5} alt="emotion5" />
      </div>

      <nav>
        <Link to={"/"}>Home</Link>
        <Link to={"/new"}>New</Link>
        <Link to={"/diary"}>Diary</Link>
      </nav>
      <button onClick={onClickButton}>New 페이지로 이동</button>
      <Routes>
        <Route path='/' element={ <Home />} />
        <Route path='/new' element={ <New />} />
        <Route path='/diary/:id' element={<Diary />} />
        <Route path="*" element={ <NotFound />} />
      </Routes>
    </>
   
  )
}

export default App
