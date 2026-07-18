import { lazy, Suspense } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Mobility } from './screens/Mobility'
import { SessionPlayer } from './screens/SessionPlayer'
import { Settings } from './screens/Settings'
import { SkillDetail } from './screens/SkillDetail'
import { SkillLibrary } from './screens/SkillLibrary'
import { Today } from './screens/Today'
import { You } from './screens/You'

// Recharts is sizeable and only the Progress screen needs it, so keep it out of the main bundle.
const Progress = lazy(() => import('./screens/Progress').then((m) => ({ default: m.Progress })))

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Today />} />
          <Route path="train" element={<SessionPlayer />} />
          <Route path="skills" element={<SkillLibrary />} />
          <Route path="skills/:skillId" element={<SkillDetail />} />
          <Route path="you" element={<You />} />
          <Route path="mobility" element={<Mobility />} />
          <Route path="settings" element={<Settings />} />
          <Route
            path="progress"
            element={
              <Suspense fallback={null}>
                <Progress />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
