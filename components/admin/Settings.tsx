'use client'
import { STUDIO } from '../data'

export default function Settings() {
  return (
    <div>
      <div className="admin-head">
        <div>
          <h1 className="admin-h1">Studio <em>settings</em></h1>
          <div className="admin-sub">Site identity · social · R2 connection</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="panel">
          <div className="panel-h"><h3>Site identity</h3></div>
          <div className="drawer" style={{ padding: 0, height: 'auto', boxShadow: 'none', width: 'auto' }}>
            <div className="field"><label>Studio name (line 1)</label><input defaultValue={STUDIO.name1} /></div>
            <div className="field"><label>Studio name (line 2)</label><input defaultValue={STUDIO.name2} /></div>
            <div className="field"><label>Tagline</label><input defaultValue={STUDIO.tagline} /></div>
            <div className="field"><label>Location</label><input defaultValue={STUDIO.location} /></div>
            <div className="field"><label>Public email</label><input defaultValue={STUDIO.email} /></div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-h"><h3>Cloudflare R2</h3><div className="meta">Connected</div></div>
          <div className="drawer" style={{ padding: 0, height: 'auto', boxShadow: 'none', width: 'auto' }}>
            <div className="field"><label>Bucket name</label><input defaultValue="portfolio-prod" /></div>
            <div className="field"><label>Public URL prefix</label><input defaultValue="https://cdn.marenholt.com/" /></div>
            <div className="field"><label>Access key ID</label><input defaultValue="••••••••••••8a31" readOnly /></div>
            <div className="field">
              <label>Region</label>
              <select>
                <option>auto</option>
                <option>weur</option>
                <option>enam</option>
              </select>
            </div>
            <button className="btn ghost">Test connection</button>
          </div>
        </div>

        <div className="panel">
          <div className="panel-h"><h3>Social</h3></div>
          <div className="drawer" style={{ padding: 0, height: 'auto', boxShadow: 'none', width: 'auto' }}>
            <div className="field"><label>Instagram</label><input defaultValue="@marenholt.studio" /></div>
            <div className="field"><label>Vimeo</label><input defaultValue="vimeo.com/marenholt" /></div>
            <div className="field"><label>Representation</label><input defaultValue={STUDIO.reps} /></div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-h"><h3>Password</h3></div>
          <div className="drawer" style={{ padding: 0, height: 'auto', boxShadow: 'none', width: 'auto' }}>
            <div className="field"><label>Current password</label><input type="password" defaultValue="" placeholder="••••••••" /></div>
            <div className="field"><label>New password</label><input type="password" defaultValue="" /></div>
            <div className="field"><label>Confirm new password</label><input type="password" defaultValue="" /></div>
            <button className="btn primary">Update password</button>
          </div>
        </div>
      </div>
    </div>
  )
}
