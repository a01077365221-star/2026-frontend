import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios'; //비도익 통신 모듈
import './Question.css';
import QuestionList from './QuestionList';

function Question() {
    // 1. 상태변수 선언
    const [formData, setFormData] = useState({
        name:'',
        phone:'',
        email:'',
        content:''
    });

    const navigate = useNavigate(); //navigate변수 (페이지 이동)


    const [agree, setAgree] = useState(false); //기본값 false


    // 2. 사용자가 입력양식에 값을 입력하면 발생되는 함수
    const handleChange = (e)=>{
        const {name, value} = e.target;
        setFormData(prev=>({
            ...prev,
            [name]:value //name 속성값을 각각 저장합니다.
        }))
    }

    // 3. 문의하기 버튼 클릭시 값을 backend측에 전송
    const handleSubmit=(e)=>{
      //1. 새로고침 방지
        e.preventDefault(); 

      // 2. 개인정보처리방침에 동의여부 체크
        if(!agree){ //체크박스에 체크하지 않았다면
          alert('개인정보처리방침에 동의해주세요.');
          return;
      }

      // 3. 백엔드서버에 데이터 입력요청처리(비동기로~ 보내기)
      //데이터 입력(post), 출력(get), 수정(put), 삭제(delete) 
      axios.post('https://web-frontend2026-my849prl77b6981b.sel3.cloudtype.app/question', formData)
      //성공시 실행할 내용
      .then( ()=>{
        alert('문의사항이 접수되었습니다.');
        setFormData({ //입력한 데이터는 모두 비워줍니다.
          name:'',
          phone:'',
          email:'',
          content:''
        });
        setAgree(false); // [수정] 동의 체크박스도 초기화
        navigate('/question'); //문의접수 직후 이동할 페이자
      })
      .catch( //실패시 실행할 내용 
        err => console.log(err) //콘솔모드에 에러 출력하기
        )
    }

  return (
    <div>
    <section className='question_section'>  
        <h2>Question</h2>
        <form className='qna_form' onSubmit={handleSubmit}>
            <div className='qna'>
                <h3>정성을 다해 답변을 해드리겠습니다.</h3>
                <div className='left_form'>
                    <p>
                        <label htmlFor='name'>성함</label>
                        <input type='text'
                            id='name'
                            name='name'
                            value={formData.name}
                            placeholder='성함을 입력해주세요'
                            onChange={handleChange}
                            required
                        />
                    </p>
                    <p>
                        <label htmlFor='phone'>전화번호</label>
                        <input type='tel' // [수정] 앞자리 0 보존 및 전화번호 입력 편의
                            id='phone'
                            name='phone'
                            placeholder='예)01012345678'
                            onChange={handleChange}
                            value={formData.phone}
                            required
                        />
                    </p>
                    <p>
                        <label htmlFor='email'>이메일</label>
                        <input type='email'
                            id='email'
                            name='email'
                            placeholder='이메일 주소를 입력하세요.'
                            onChange={handleChange}
                            value={formData.email}
                            required
                        />
                    </p>
                </div>
                
                {/* 문의하기, 동의하기 체크박스, 전송버튼 */}
                <div className='right_form'>
                    <p>
                        <label htmlFor='content'>문의 내용</label>
                        <textarea
                            id='content'
                            cols="30" rows="10"
                            name='content'
                            placeholder='문의 내용을 입력하세요.'
                            onChange={handleChange}
                            value={formData.content}
                            required
                        >
                        </textarea>
                    </p>
                </div>
                
                <div className='qna_bottom'>
                    <input type='checkbox'
                        id='agree'
                        checked={agree}
                        onChange={(e)=>setAgree(e.target.checked)}
                    />

                    <label htmlFor='agree'>
                        개인정보 처리방침에 동의합니다.
                    </label>
                <button type='submit'>SEND</button>
                </div>
            </div>
        </form>
    </section>

    <QuestionList />
  </div>
  )
}

export default Question