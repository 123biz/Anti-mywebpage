import { useState } from 'react'
import './App.css'

import photo from './photo.png' // 사진 파일을 불러옵니다

function App() {
    const [buttonText, setButtonText] = useState('나와 대화하기')
    const [isSuccess, setIsSuccess] = useState(false)

    const handleContactClick = () => {
        alert('반갑습니다! 곧 연락드리겠습니다. (React App에서 보냅니다)')

        setButtonText('메시지 전송 완료! ✅')
        setIsSuccess(true)

        setTimeout(() => {
            setButtonText('나와 대화하기')
            setIsSuccess(false)
        }, 2000)
    }

    return (
        <div className="container">
            <header className="header">
                <div className="profile-img-container">
                    <img src={photo} alt="프로필" className="profile-img" /> {/* 사진을 화면에 표시합니다 */}
                </div>
                <h1>홍용기</h1>
                <p className="job-title">AI 비즈니스 전문가 & 개발자</p>
            </header>

            <section className="section">
                <h2>소개</h2>
                <p>안녕하세요! 저는 인공지능 기술을 비즈니스에 접목하여 새로운 가치를 창출하는 것에 관심이 많습니다. 기술과 사람을 잇는 통로 역할을 꿈꿉니다.</p>
            </section>

            <section className="section">
                <h2>관심 분야</h2>
                <div className="tag-container">
                    <span className="tag">AI 비즈니스</span>
                    <span className="tag">데이터 분석</span>
                    <span className="tag">자동화 솔루션</span>
                    <span className="tag">웹 트렌드</span>
                </div>
            </section>

            <section className="section contact-section">
                <h2>연락처</h2>
                <p>프로필이 마음에 드신다면 아래 버튼을 눌러주세요!</p>
                <button
                    onClick={handleContactClick}
                    className={`primary-btn ${isSuccess ? 'success' : ''}`}
                    style={{ backgroundColor: isSuccess ? '#10b981' : '' }}
                >
                    {buttonText}
                </button>
            </section>

            <footer className="footer">
                <p>&copy; 2026 홍용기. All rights reserved.</p>
            </footer>
        </div>
    )
}

export default App
