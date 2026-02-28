import React, { useState } from 'react'
import { Save, RefreshCcw, Shield, Bell, Globe, Palette, Database, Key } from 'lucide-react'
import PageHeader from '@components/common/PageHeader'
import Tabs from '@components/common/Tabs'
import toast from 'react-hot-toast'

const TABS = [
  { id: 'general',  label: 'General' },
  { id: 'security', label: 'Security' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'integrations', label: 'Integrations' },
]

function Toggle({ label, desc, value, onChange }) {
  return (
    <div className="flex items-start justify-between py-4 border-b border-slate-100 last:border-0">
      <div className="flex-1 pr-4">
        <div className="font-medium text-slate-700 text-sm">{label}</div>
        {desc && <p className="text-xs text-slate-400 mt-0.5">{desc}</p>}
      </div>
      <button onClick={()=>onChange(!value)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${value?'bg-primary-600':'bg-slate-200'}`}>
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${value?'translate-x-6':'translate-x-1'}`}/>
      </button>
    </div>
  )
}

export default function AdminSettings() {
  const [tab, setTab] = useState('general')
  const [settings, setSettings] = useState({
    maintenanceMode: false, allowRegistrations: true, emailVerification: true,
    twoFactorAuth: false, loginAlerts: true, sessionTimeout: true,
    emailNotifications: true, smsNotifications: false, pushNotifications: true,
    weeklyDigest: true, adminAlerts: true,
  })

  const toggle = key => setSettings(p => ({ ...p, [key]: !p[key] }))
  const save   = () => toast.success('Settings saved successfully!')

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <PageHeader title="Platform Settings" subtitle="Configure your Career Guidance platform" />
      <Tabs tabs={TABS} activeTab={tab} onChange={setTab} />

      {tab === 'general' && (
        <div className="card space-y-1">
          <h3 className="font-semibold text-slate-700 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Globe size={15} className="text-primary-500"/> General Settings
          </h3>
          <Toggle label="Maintenance Mode" desc="Temporarily disable public access while performing maintenance" value={settings.maintenanceMode} onChange={()=>toggle('maintenanceMode')}/>
          <Toggle label="Allow New Registrations" desc="Enable or disable new user sign-ups" value={settings.allowRegistrations} onChange={()=>toggle('allowRegistrations')}/>
          <Toggle label="Email Verification Required" desc="Require users to verify their email before accessing the platform" value={settings.emailVerification} onChange={()=>toggle('emailVerification')}/>
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="label">Platform Name</label><input className="input" defaultValue="CareerGuide Pro"/></div>
            <div><label className="label">Support Email</label><input type="email" className="input" defaultValue="support@careerguide.in"/></div>
            <div><label className="label">Max Sessions Per User</label><input type="number" className="input" defaultValue="3"/></div>
            <div><label className="label">AI Model Endpoint</label><input className="input" defaultValue="http://localhost:8001/predict"/></div>
          </div>
        </div>
      )}

      {tab === 'security' && (
        <div className="card space-y-1">
          <h3 className="font-semibold text-slate-700 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Shield size={15} className="text-primary-500"/> Security Settings
          </h3>
          <Toggle label="Two-Factor Authentication" desc="Require 2FA for all admin accounts" value={settings.twoFactorAuth} onChange={()=>toggle('twoFactorAuth')}/>
          <Toggle label="Login Alerts" desc="Send email alerts on new logins to admin accounts" value={settings.loginAlerts} onChange={()=>toggle('loginAlerts')}/>
          <Toggle label="Session Timeout" desc="Auto-logout users after 30 minutes of inactivity" value={settings.sessionTimeout} onChange={()=>toggle('sessionTimeout')}/>
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="label">JWT Secret (last 4)</label><input className="input font-mono" defaultValue="****3a9f" readOnly/></div>
            <div><label className="label">Token Expiry (hours)</label><input type="number" className="input" defaultValue="24"/></div>
          </div>
          <button className="btn-outline mt-2 text-sm"><Key size={14}/> Rotate API Keys</button>
        </div>
      )}

      {tab === 'notifications' && (
        <div className="card space-y-1">
          <h3 className="font-semibold text-slate-700 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Bell size={15} className="text-primary-500"/> Notification Settings
          </h3>
          <Toggle label="Email Notifications" desc="Send transactional emails for sessions, assessments and reports" value={settings.emailNotifications} onChange={()=>toggle('emailNotifications')}/>
          <Toggle label="SMS Notifications" desc="Send SMS reminders for upcoming sessions" value={settings.smsNotifications} onChange={()=>toggle('smsNotifications')}/>
          <Toggle label="Push Notifications" desc="Browser push notifications for students" value={settings.pushNotifications} onChange={()=>toggle('pushNotifications')}/>
          <Toggle label="Weekly Digest" desc="Send weekly progress digest to parents" value={settings.weeklyDigest} onChange={()=>toggle('weeklyDigest')}/>
          <Toggle label="Admin Alerts" desc="Alert admins on critical system events" value={settings.adminAlerts} onChange={()=>toggle('adminAlerts')}/>
        </div>
      )}

      {tab === 'integrations' && (
        <div className="card space-y-4">
          <h3 className="font-semibold text-slate-700 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Database size={15} className="text-primary-500"/> API Integrations
          </h3>
          {[['Google OAuth','GOOGLE_CLIENT_ID'],['Razorpay','RAZORPAY_KEY_ID'],['SendGrid Email','SENDGRID_API_KEY'],['AWS S3','AWS_ACCESS_KEY'],['OpenAI API','OPENAI_API_KEY']].map(([name,key])=>(
            <div key={name} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="flex-1">
                <div className="font-medium text-slate-700 text-sm">{name}</div>
                <div className="text-xs text-slate-400 font-mono">{key}</div>
              </div>
              <input type="password" className="input w-48 text-sm" defaultValue="••••••••••••" />
            </div>
          ))}
        </div>
      )}

      <button onClick={save} className="btn-primary w-full justify-center py-3">
        <Save size={16}/> Save All Settings
      </button>
    </div>
  )
}
