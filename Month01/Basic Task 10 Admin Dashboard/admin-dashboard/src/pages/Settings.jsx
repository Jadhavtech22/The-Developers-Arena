import React from 'react'


export default function Settings() {
return (
<section>
<h1 className="page-title">Settings</h1>
<form className="settings-form" onSubmit={e => e.preventDefault()}>
<label>
Display name
<input aria-label="Display name" type="text" defaultValue="Admin User" />
</label>


<label>
Email
<input aria-label="Email" type="email" defaultValue="admin@example.com" />
</label>


<fieldset>
<legend>Notifications</legend>
<label>
<input type="checkbox" defaultChecked /> Email notifications
</label>
<label>
<input type="checkbox" /> Push notifications
</label>
</fieldset>


<button type="submit" className="btn-primary">Save settings</button>
</form>
</section>
)
}