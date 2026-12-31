import React, { useState, useEffect } from 'react';
import axios from 'axios';
import newIcon from './assets/images/newIcon.gif';

function QuestionList() {
    const [data, setData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemPerPage = 5;

    const indexOfLast = currentPage * itemPerPage;
    const indexOfFirst = indexOfLast - itemPerPage;
    const currentItems = data.slice(indexOfFirst, indexOfLast);

    const totalpage = Math.ceil(data.length / itemPerPage);
    let startPage = Math.max(1, currentPage - 2);
    let lastPage = totalpage > 0 ? Math.min(totalpage, startPage + 4) : 1;

    const pageNumbers = Array.from(
        { length: lastPage - startPage + 1 },
        (_, i) => startPage + i
    );

    const loadData = () => {
        axios
            .get('http://localhost:9070/api/question')
            .then((res) => setData(res.data))
            .catch((err) => console.log(err));
    };

    useEffect(() => {
        loadData();
    }, []);

    const formmatDate = (date) => {
        const d = new Date(date);
        return d.toLocaleDateString('ko-KR');
    };

    const today = new Date().toLocaleDateString('ko-KR');

    return (
        <section className="question_list_section">
            <h2>관리자 페이지 - 문의하기</h2>
            <table className="question_table">
                <colgroup>
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '110px' }} />
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '180px' }} />
                    <col style={{ width: 'auto' }} />
                    <col style={{ width: '120px' }} />
                </colgroup>
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>이름</th>
                        <th>연락처</th>
                        <th>이메일</th>
                        <th>문의내용</th>
                        <th>접수일</th>
                    </tr>
                </thead>
                <tbody>
                    {currentItems.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.phone}</td>
                            <td>{item.email}</td>
                            <td className="content_cell">
                                <div className="content_wrap">
                                    <span className="content_text" title={item.content}>
                                        {item.content}
                                    </span>
                                    {formmatDate(item.date) === today && (
                                        <img
                                            src={newIcon}
                                            alt="신규글"
                                            className="icon_new"
                                        />
                                    )}
                                </div>
                            </td>
                            <td>{formmatDate(item.date)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* table 밖으로 이동 */}
            <div
                className="pagination"
                style={{ textAlign: 'center', width: '100%', paddingTop: '20px' }}
            >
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
                    <button type="button" disabled>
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

                {currentPage < totalpage ? (
                    <button
                        type="button"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        style={{
                            marginRight: '5px',
                            backgroundColor: '#4caf50',
                            color: '#fff',
                            padding: '5px 8px',
                            borderRadius: '4px',
                        }}
                    >
                        다음
                    </button>
                ) : (
                    <button type="button" disabled>
                        다음
                    </button>
                )}
            </div>
        </section>
    );
}

export default QuestionList;