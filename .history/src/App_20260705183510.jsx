
import './App.css';
import { Route, Routes, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import New from './pages/New';
import Diary from './pages/Diary';
import NotFound from './pages/NotFound'
import Button from './components/Button';

import { getEmotionImage } from './util/get-emotion-image';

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
      <Button />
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
