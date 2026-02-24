import { useState } from 'react'
import { PracticeSession } from './components/PracticeSession'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'practice' | 'results'>('home')

  // UIの一部となるメインコンテンツ
  const renderContent = () => {
    switch (activeTab) {
      case 'practice':
        return (
          <PracticeSession />
        );
      case 'results':
        return (
          <div className="card animate-fade-in">
            <h2>成績一覧</h2>
            <p>ここに過去の成績やスコア情報が表示されます。</p>
          </div>
        );
      case 'home':
      default:
        return (
          <div className="card animate-fade-in" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <h2 style={{ fontSize: '2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
              簿記2級 模試アプリへようこそ
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
              日々の仕訳処理や精算表作成の練習を行い、合格に向けた力を身につけましょう。
              直感的でモダンなインターフェースで、サクサク学習を進められます。
            </p>
            <button
              className="btn btn-primary"
              onClick={() => setActiveTab('practice')}
              style={{ fontSize: '1.1rem', padding: '0.8rem 2rem' }}
            >
              今すぐ練習を始める
            </button>
          </div>
        );
    }
  }

  return (
    <div className="app-container">
      {/* ヘッダー部分 */}
      <header className="header">
        <h1>Bookkeeping Master</h1>
        <nav className="nav-links">
          <button
            className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            ホーム
          </button>
          <button
            className={`nav-link ${activeTab === 'practice' ? 'active' : ''}`}
            onClick={() => setActiveTab('practice')}
          >
            模試練習
          </button>
          <button
            className={`nav-link ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
          >
            成績
          </button>
        </nav>
      </header>

      {/* メインコンテンツ */}
      <main className="main-content">
        {renderContent()}
      </main>

      {/* フッター部分 */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Bookkeeping Practice App. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
