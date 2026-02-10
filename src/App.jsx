import { useState } from 'react' // 1. 리액트에서 useState 훅을 가져옵니다.

function App() {
    // 2. 상태(State) 선언
    // [변수명, Setter함수] = useState(초기값)
    // 백엔드로 치면: private int count = 0; 같은 느낌
    const [count, setCount] = useState(0);
    const [myText, setMyText] = useState("");

    return (
        <div style={{ padding: '50px' }}>
            <h1>👨‍💻 백엔드 개발자의 리액트 찍먹</h1>

            {/* 영역 1: 카운터 */}
            <div style={{ marginBottom: '30px', border: '1px solid #ddd', padding: '20px' }}>
                <h2>카운트: {count}</h2>
                <button onClick={() => setCount(count + 1)}>증가 (+)</button>
                <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>감소 (-)</button>
                {/* 주의: count++ 절대 금지! 무조건 setCount를 써야 리액트가 변경을 감지함 */}
            </div>

            {/* 영역 2: 실시간 타이핑 (데이터 바인딩) */}
            <div style={{ border: '1px solid #ddd', padding: '20px' }}>
                <h2>타이핑 따라하기</h2>
                <input
                    type="text"
                    placeholder="여기에 입력해보세요"
                    onChange={(e) => setMyText(e.target.value)}
                />
                <p>결과: <strong>{myText}</strong></p>
            </div>
        </div>
    )
}

export default App