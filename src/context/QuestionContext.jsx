import { createContext, useContext, useState } from 'react'

export const QuestionContext = createContext({})

export const QuestionProvider = ({ children }) => {
  const [refreshCounter, setRefreshCounter] = useState(0)

  const triggerRefresh = () => {
    setRefreshCounter((current) => current + 1)
  }

  return (
    <QuestionContext.Provider value={{ refreshCounter, triggerRefresh }}>
      {children}
    </QuestionContext.Provider>
  )
}

export const useQuestions = () => useContext(QuestionContext)
