import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Topbar } from './Topbar'
import { Pager } from './Pager'
import { Footer } from './Footer'
import styles from './AppLayout.module.css'

export function AppLayout() {
  const { pathname } = useLocation()

  // Ao trocar de tela, volta para o topo
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className={styles.app}>
      <Topbar />
      <main className={styles.main}>
        <Outlet />
        <Pager />
      </main>
      <Footer />
    </div>
  )
}
