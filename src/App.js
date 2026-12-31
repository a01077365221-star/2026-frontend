import './App.css';
import { useContext } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Main from './components/Main';
import Goods from './components/Goods';
import GoodsCreate from './components/GoodsCreate';
import GoodsUpdate from './components/GoodsUpdate';
import BookStore from './components/BookStore';
import BookStoreCreate from './components/BookStoreCreate';
import BookStoreUpdate from './components/BookStoreUpdate';
import Fruits from './components/Fruits';
import FruitsCreate from './components/FruitsCreate';
import FruitsUpdate from './components/FruitsUpdate';
import Noodle from './components/Noodle';
import Login from './components/Login';
import Join from './components/Join';
import Login2 from './components/Login2';
import Join2 from './components/Join2';
import Question from './components/Question';
import { AlterContext, AlterProvider } from './components/AlterContext';

function AppContent() {
  const {
    goodsCount = 0,
    fruitsCount = 0,
    bookStoreCount = 0,
  } = useContext(AlterContext) ?? {};

  const badgeStyle = {
    display: 'inline-block',
    marginLeft: 6,
    background: '#ff0000',
    color: '#ffffff',
    borderRadius: '50%',
    width: '22px',
    height: '22px',
    fontSize: '14px',
    textAlign: 'center',
    lineHeight: '22px',
    fontWeight: 'bold',
  };

  return (
    <BrowserRouter>
      <header>
        <h1>Frontend(React) + Backend(MySQL) Setting, DB데이터 입력(C)/수정(U)/출력(R)/삭제(D)</h1>
        <nav>
          <ul>
            <li><Link to='/'>Main</Link></li>
            <li>
              <Link to='/goods'>
                Goods
                {goodsCount > 0 && (
                  <span style={badgeStyle}>{goodsCount}</span>
                )}
              </Link>
            </li>
            <li>
              <Link to='/bookstore'>
                BookStore
                {bookStoreCount > 0 && (
                  <span style={badgeStyle}>{bookStoreCount}</span>
                )}
              </Link>
            </li>
            <li>
              <Link to='/fruits'>
                Fruits
                {fruitsCount > 0 && (
                  <span style={badgeStyle}>{fruitsCount}</span>
                )}
              </Link>
            </li>
            <li><Link to='/noodle'>Noodle</Link></li>
            <li><Link to='/login'>로그인&회원가입</Link></li>
            <li><Link to='/login2'>로그인&회원가입2</Link></li>
            <li><Link to='/question'>문의하기</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path='/' element={<Main />} />
          <Route path='/goods' element={<Goods />} />
          <Route path='/goodscreate' element={<GoodsCreate />} />
          <Route path='/goods/:g_code' element={<GoodsUpdate />} />
          <Route path='/bookstore' element={<BookStore />} />
          <Route path='/bookstorecreate' element={<BookStoreCreate />} />
          <Route path='/bookstore/:code' element={<BookStoreUpdate />} />
          <Route path='/fruits' element={<Fruits />} />
          <Route path='/fruitscreate' element={<FruitsCreate />} />
          <Route path='/fruits/:num' element={<FruitsUpdate />} />
          <Route path='/noodle' element={<Noodle />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Join />} />
          <Route path='/login2' element={<Login2 />} />
          <Route path='/register2' element={<Join2 />} />
          <Route path='/question' element={<Question />} />
        </Routes>
      </main>

      <footer>
        <address>Copyright&copy;2026 React Frontend_Backend + MySQL all rights reserved.</address>
      </footer>
    </BrowserRouter>
  );
}

function App() {
  return (
    <AlterProvider>
      <AppContent />
    </AlterProvider>
  );
}

export default App;