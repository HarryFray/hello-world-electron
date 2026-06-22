import { useState } from 'react'
import './App.css'

function App(): React.JSX.Element {
  const [ipcResult, setIpcResult] = useState<string | null>(null)

  const handlePing = async (): Promise<void> => {
    const result = await window.api.ping()
    setIpcResult(`${result.message} (v${result.version})`)
  }

  return (
    <main className="app">
      <h1>Hello World World</h1>
      <p className="subtitle">Electron + Vite + React + TypeScript</p>
      <button type="button" onClick={handlePing}>
        Ping main process
      </button>
      {ipcResult && <p className="ipc-result">{ipcResult}</p>}
    </main>
  )
}

export default App
