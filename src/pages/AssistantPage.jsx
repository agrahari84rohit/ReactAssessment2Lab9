import { useState } from 'react'
import { useProductContext } from '../context/useProductContext'

export default function AssistantPage() {
  const { products } = useProductContext()
  const [input, setInput] = useState('')
  const [answer, setAnswer] = useState('Ask for a product recommendation or a quick pricing insight.')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generateFallbackAnswer = (question) => {
    const lowerQuestion = question.toLowerCase()
    const cheapest = [...products].sort((a, b) => a.price - b.price)[0]
    const featured = products.slice(0, 3).map((product) => product.name).join(', ')

    if (lowerQuestion.includes('price') || lowerQuestion.includes('cheap')) {
      return `The most budget-friendly option right now is ${cheapest?.name || 'our starter blend'} at $${cheapest?.price?.toFixed(2) || '0.00'}.`
    }

    if (lowerQuestion.includes('recommend') || lowerQuestion.includes('best')) {
      return `A strong mix for the dashboard is ${featured}. These items are popular and easy to highlight for promotions.`
    }

    return `I can help with product suggestions or pricing guidance. Right now the catalog has ${products.length} items, including ${featured}.`
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const question = input.trim()
    if (!question || loading) return

    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:11434/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'llama3.2', messages: [{ role: 'user', content: question }] }),
      })

      if (!response.ok) {
        throw new Error('Ollama unavailable')
      }

      const data = await response.json()
      setAnswer(data?.message?.content || 'I could not generate a response from the model.')
    } catch (fetchError) {
      console.error(fetchError)
      setAnswer(generateFallbackAnswer(question))
      setError('Ollama is not available, so the assistant is using the built-in fallback suggestions instead.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page-stack">
      <article className="card">
        <p className="eyebrow">AI assistant</p>
        <h1>Ask for pricing or promotion ideas</h1>
        <p className="subtle-text">The assistant can use your catalog context to suggest products, compare prices, or highlight best-sellers.</p>
      </article>

      <article className="card assistant-card">
        <form className="assistant-form" onSubmit={handleSubmit}>
          <label htmlFor="assistant-question">What would you like to ask?</label>
          <textarea
            id="assistant-question"
            rows="4"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Example: Which products should I feature this week?"
          />
          <div className="form-actions">
            <button className="primary-btn" type="submit" disabled={loading || !input.trim()}>
              {loading ? 'Thinking…' : 'Ask assistant'}
            </button>
          </div>
        </form>

        <article className="answer-box">
          <h2>Assistant response</h2>
          <p>{answer}</p>
          {error ? <p className="error-pill">{error}</p> : null}
        </article>
      </article>
    </section>
  )
}
