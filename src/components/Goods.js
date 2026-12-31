import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import { AlterContext } from './AlterContext';

function Goods() {
  const [data, setData] = useState([]);
  const { setGoodsCount } = useContext(AlterContext) ?? {};

  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 5;

  const [inputKeyword, setInputKeyword] = useState('');
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    setKeyword(inputKeyword);
    setCurrentPage(1);
  };

  const filteredData = data.filter((item) =>
    (item.g_name ?? '').toLowerCase().includes(keyword.toLowerCase())
  );

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const loadData = () => {
    axios
      // .get('http://localhost:9070/goods')
      .get('https://web-frontend2026-my849prl77b6981b.sel3.cloudtype.app/goods')
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
        setData(list);
        setGoodsCount?.(list.length);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteData = (g_code) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      axios
        .delete(`https://web-frontend2026-my849prl77b6981b.sel3.cloudtype.app/goods/${g_code}`)
        // .delete(`http://localhost:9070/goods/${g_code}`)
        .then(() => {
          alert('데이터가 성공적으로 삭제되었습니다.');
          loadData();
        })
        .catch((err) => console.log(err));
    }
  };

  const indexOfLast = currentPage * itemPerPage;
  const indexOfFirst = indexOfLast - itemPerPage;

  const currentItems = filteredData.slice(indexOfFirst, indexOfLast);
  const totalPage = Math.ceil(filteredData.length / itemPerPage);

  const startPage = Math.max(1, currentPage - 2);
  const lastPage = totalPage > 0 ? Math.min(totalPage, startPage + 4) : 1;

  const pageNumbers = Array.from(
    { length: lastPage - startPage + 1 },
    (_, i) => startPage + i
  );

  return (
    <section>
      <h2>1. Goods DB 입력(C), 출력(R), 수정(U), 삭제(D)</h2>
      <p>MySQL DB에 있는 자료를 출력(SELECT)하고, 자료입력(INSERT), 삭제(DELETE), 수정(UPDATE) 실습하기 - C,R,U,D</p>
      <br />

      <h3>기능 추가 사항</h3>
      <ol>
        <li>1. create메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 함.</li>
        <li>2. update메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 함.</li>
        <li>3. delete메뉴 : 해당 id값에 일치하는 자료 삭제 요청(axios.delete)</li>
        <li>4. 삭제 후 목록 다시 불러오기(자동 갱신)</li>
        <li>5. 페이지네이션(Pagination)</li>
        <li>6. 글등록, 삭제시 해당 상태값을 불러와 ConText표시하기</li>
      </ol>

      <table>
        <thead>
          <tr>
            <th>코드번호</th>
            <th>상품명</th>
            <th>상품가격</th>
            <th>편집</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((item) => (
            <tr key={item.g_code}>
              <td>{item.g_code}</td>
              <td>{item.g_name}</td>
              <td>{Number(item.g_cost).toLocaleString()}</td>
              <td>
                <button
                  type="button"
                  className="btn update_btn"
                  onClick={() => navigate(`/goods/${item.g_code}`)}
                >
                  수정
                </button>
                &nbsp;
                <button
                  type="button"
                  className="btn del_btn"
                  onClick={() => deleteData(item.g_code)}
                >
                  삭제
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="table_bottom">
        <button
          type="button"
          className="btn insert_btn"
          onClick={() => navigate('/goodscreate')}
        >
          상품등록
        </button>
      </div>

      <div className="pagination" style={{ textAlign: 'center', width: '760px' }}>
        {currentPage > 1 ? (
          <button
            type="button"
            onClick={() => setCurrentPage(currentPage - 1)}
            style={{
              marginRight: '5px',
              backgroundColor: '#4caf50',
              color: '#fff',
              padding: '5px 8px',
              borderRadius: '4px',
            }}
          >
            이전
          </button>
        ) : (
          <button
            type="button"
            disabled
            style={{
              marginRight: '5px',
              backgroundColor: '#f0f0f0',
              color: '#000',
              padding: '4px 8px',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          >
            이전
          </button>
        )}
        &nbsp;

        {pageNumbers.map((number) => (
          <button
            type="button"
            key={number}
            style={{
              marginRight: '5px',
              backgroundColor: currentPage === number ? '#4caf50' : '#f0f0f0',
              color: currentPage === number ? '#fff' : '#000',
              padding: '6px 12px',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
            onClick={() => setCurrentPage(number)}
          >
            {number}
          </button>
        ))}

        {currentPage < totalPage ? (
          <button
            type="button"
            onClick={() => setCurrentPage(currentPage + 1)}
            style={{
              marginRight: '5px',
              marginLeft: '2px',
              backgroundColor: '#4caf50',
              color: '#fff',
              padding: '5px 8px',
              borderRadius: '4px',
            }}
          >
            다음
          </button>
        ) : (
          <button
            type="button"
            disabled
            style={{
              marginLeft: '5px',
              backgroundColor: '#f0f0f0',
              color: '#000',
              padding: '4px 8px',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
          >
            다음
          </button>
        )}
      </div>

      <div className="search_box">
        <input
          type="search"
          placeholder="상품명 검색"
          value={inputKeyword}
          onChange={(e) => setInputKeyword(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            width: '250px',
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
        />
        <button
          type="button"
          onClick={handleSearch}
          style={{
            marginLeft: '10px',
            padding: '4px 15px',
            border: '2px solid #b36703',
            borderRadius: '4px',
            backgroundColor: '#b36703',
            color: '#fff',
            cursor: 'pointer',
            transform: 'translateY(2px)',
          }}
        >
          검색
        </button>
      </div>
    </section>
  );
}

export default Goods;