import { useState } from 'react'

export default function App() {
    const [text, setText] = useState("")
    const [target, setTarget] = useState("en")
    const [result, setResult] = useState("")
    const [loading, setLoading] = useState(false)

    const onTranslate = async () => {
        setLoading(true)
        setResult("")
        try {
            const res = await fetch('/api/translate', {
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({ text, target_lang: target })
            })
            const data = await res.json()
            setResult(data.result || "")
        } catch (e) {
            setResult(`Error: ${e.message}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{maxWidth: 720, margin: '40px auto', fontFamily:'sans-serif'}}>
            <h1>Prizm 번역 샘플</h1>
            <textarea
                value={text}
                onChange={e=>setText(e.target.value)}
                rows={6}
                style={{width:'100%'}}
                placeholder="번역할 텍스트를 입력하세요"
            />
            <div style={{margin:'12px 0'}}>
                <label>Target: </label>
                <select value={target} onChange={e=>setTarget(e.target.value)}>
                    <option value="en">영어(en)</option>
                    <option value="ko">한국어(ko)</option>
                    <option value="jp">일본어(jp)</option>
                </select>
            </div>
            <button onClick={onTranslate} disabled={loading}>
                {loading ? '번역 중…' : '번역'}
            </button>
            <pre style={{background:'#f6f6f8', padding:12, marginTop:16, whiteSpace:'pre-wrap'}}>
        {result}
      </pre>
        </div>
    )
}
