'use client'
import { ACTIVITY } from '../data'

export default function ActivityLog() {
  const ext = [
    ...ACTIVITY,
    { t: '4 days ago', verb: 'login', text: 'Signed in from 71.198.x.x (Los Angeles)' },
    { t: '5 days ago', verb: 'edit', text: 'Updated tags on 8 photos in Editorial' },
    { t: '1 week ago', verb: 'create', text: 'Added new category "Travel"' },
    { t: '1 week ago', verb: 'upload', text: 'Uploaded 47 photos · LA workshop' },
    { t: '2 weeks ago', verb: 'publish', text: 'Reordered home reel queue' },
  ]

  return (
    <div>
      <div className="admin-head">
        <div>
          <h1 className="admin-h1">Activity <em>log</em></h1>
          <div className="admin-sub">Audit trail · last 30 days</div>
        </div>
      </div>
      <div className="panel">
        <div className="activity">
          {ext.map((a, i) => (
            <div className="item" key={i}>
              <div className="time">{a.t}</div>
              <div className="dot"></div>
              <div>{a.text}</div>
              <div className="verb">{a.verb}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
