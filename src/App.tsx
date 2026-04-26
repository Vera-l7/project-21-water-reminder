import { useState, useEffect } from 'react'
import './App.css'

interface Reminder {
  id: string
  time: string
  amount: number
  completed: boolean
}

function App() {
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: '1', time: '08:00', amount: 250, completed: false },
    { id: '2', time: '10:00', amount: 200, completed: false },
    { id: '3', time: '12:00', amount: 250, completed: false },
    { id: '4', time: '14:00', amount: 200, completed: false },
    { id: '5', time: '16:00', amount: 250, completed: false },
    { id: '6', time: '18:00', amount: 200, completed: false },
    { id: '7', time: '20:00', amount: 200, completed: false },
    { id: '8', time: '22:00', amount: 150, completed: false },
  ])
  const [dailyGoal, setDailyGoal] = useState(2000)
  const [newTime, setNewTime] = useState('')
  const [newAmount, setNewAmount] = useState(250)
  const [showAdd, setShowAdd] = useState(false)

  const todayIntake = reminders.filter(r => r.completed).reduce((sum, r) => sum + r.amount, 0)
  const progress = Math.min((todayIntake / dailyGoal) * 100, 100)
  const remaining = Math.max(dailyGoal - todayIntake, 0)

  const toggleReminder = (id: string) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r))
  }

  const addReminder = () => {
    if (!newTime) return
    const id = Date.now().toString()
    setReminders([...reminders, { id, time: newTime, amount: newAmount, completed: false }])
    setNewTime('')
    setShowAdd(false)
  }

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id))
  }

  const resetDaily = () => {
    setReminders(reminders.map(r => ({ ...r, completed: false })))
  }

  useEffect(() => {
    const checkReminder = () => {
      const now = new Date()
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
      reminders.forEach(r => {
        if (r.time === currentTime && !r.completed) {
          // 可以在这里添加通知逻辑
        }
      })
    }
    const interval = setInterval(checkReminder, 60000)
    return () => clearInterval(interval)
  }, [reminders])

  return (
    <div className="app">
      <header>
        <h1>💧 喝水提醒助手</h1>
        <p>Water Reminder - 保持健康饮水习惯</p>
      </header>

      <main>
        {/* 进度卡片 */}
        <section className="progress-card">
          <h2>今日饮水进度</h2>
          <div className="progress-circle">
            <svg viewBox="0 0 100 100">
              <circle className="progress-bg" cx="50" cy="50" r="45" />
              <circle
                className="progress-bar"
                cx="50"
                cy="50"
                r="45"
                strokeDasharray={`${progress * 2.83} 283`}
              />
            </svg>
            <div className="progress-text">
              <span className="percent">{Math.round(progress)}%</span>
              <span className="intake">{todayIntake}ml</span>
            </div>
          </div>
          <div className="goal-info">
            <p>目标: <strong>{dailyGoal}ml</strong></p>
            <p>剩余: <strong>{remaining}ml</strong></p>
          </div>
          <input
            type="number"
            value={dailyGoal}
            onChange={(e) => setDailyGoal(Number(e.target.value))}
            className="goal-input"
            placeholder="每日目标 (ml)"
          />
        </section>

        {/* 提醒列表 */}
        <section className="reminders">
          <h2>今日提醒</h2>
          <div className="reminder-list">
            {reminders.sort((a, b) => a.time.localeCompare(b.time)).map(r => (
              <div key={r.id} className={`reminder-item ${r.completed ? 'completed' : ''}`}>
                <span className="time">{r.time}</span>
                <span className="amount">{r.amount}ml</span>
                <button
                  className={`check-btn ${r.completed ? 'checked' : ''}`}
                  onClick={() => toggleReminder(r.id)}
                >
                  {r.completed ? '✓' : '○'}
                </button>
                <button className="delete-btn" onClick={() => deleteReminder(r.id)}>×</button>
              </div>
            ))}
          </div>

          {/* 添加提醒 */}
          {showAdd ? (
            <div className="add-form">
              <input
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
              />
              <input
                type="number"
                value={newAmount}
                onChange={(e) => setNewAmount(Number(e.target.value))}
                placeholder="ml"
              />
              <button onClick={addReminder}>添加</button>
              <button onClick={() => setShowAdd(false)}>取消</button>
            </div>
          ) : (
            <button className="add-btn" onClick={() => setShowAdd(true)}>+ 添加提醒</button>
          )}
        </section>

        {/* 统计 */}
        <section className="stats">
          <h2>饮水统计</h2>
          <div className="stat-grid">
            <div className="stat-item">
              <span className="stat-value">{reminders.filter(r => r.completed).length}</span>
              <span className="stat-label">已完成</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{reminders.filter(r => !r.completed).length}</span>
              <span className="stat-label">待完成</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{Math.round(todayIntake / 250)}</span>
              <span className="stat-label">杯数</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{progress >= 100 ? '✓' : '○'}</span>
              <span className="stat-label">达标</span>
            </div>
          </div>
        </section>

        <button className="reset-btn" onClick={resetDaily}>🔄 重置今日记录</button>
      </main>

      <footer>
        <p>喝水提醒助手 v1.0 - 保持健康饮水习惯</p>
      </footer>
    </div>
  )
}

export default App