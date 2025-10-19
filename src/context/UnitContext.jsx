import { createContext, useContext, useState } from 'react'

const UnitContext = createContext()

export function UnitProvider({ children }) {
  const [unit, setUnit] = useState('metric') // 'metric' = Celsius, 'imperial' = Fahrenheit

  function toggleUnit() {
    setUnit((u) => (u === 'metric' ? 'imperial' : 'metric'))
  }

  return (
    <UnitContext.Provider value={{ unit, toggleUnit }}>
      {children}
    </UnitContext.Provider>
  )
}

export function useUnit() {
  return useContext(UnitContext)
}

export default UnitContext
