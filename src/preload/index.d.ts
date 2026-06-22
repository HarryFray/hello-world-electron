import { ElectronAPI } from '@electron-toolkit/preload'
import type { PingResult } from './index'

export interface Api {
  ping: () => Promise<PingResult>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: Api
  }
}
