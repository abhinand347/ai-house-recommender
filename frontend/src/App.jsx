/**
 * App.jsx
 * Root component — manages the view state between InputForm and ResultsPage.
 */

import { useState } from 'react'
import InputForm from './InputForm'
import ResultsPage from './ResultsPage'

export default function App() {
  const [results, setResults] = useState(null)
  const [userInput, setUserInput] = useState(null)

  function handleResults(plans, input) {
    setResults(plans)
    setUserInput(input)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleReset() {
    setResults(null)
    setUserInput(null)
  }

  return (
    <>
      {results
        ? <ResultsPage plans={results} userInput={userInput} onReset={handleReset} />
        : <InputForm onResults={handleResults} />
      }
    </>
  )
}
