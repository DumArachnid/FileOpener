import "./_group.css";

export function Current() {
  return (
    <main className="startup-preview startup-current">
      <div className="startup-current-top">Study Desk · Daily start</div>
      <section className="startup-current-card" aria-label="Current startup sign-in">
        <div className="startup-current-mark" aria-hidden="true"><span /></div>
        <p className="startup-current-kicker">Good evening</p>
        <h1>Your study desk is ready.</h1>
        <p className="startup-current-date">Monday, November 23</p>
        <p className="startup-current-copy">
          Sign in with the local username and password saved on this browser.
        </p>
        <form className="startup-current-form">
          <label>
            Username
            <input value="DumArachnid" readOnly />
          </label>
          <label>
            Password
            <input value="" placeholder="Enter your password" readOnly />
          </label>
          <button className="startup-current-button" type="button">Unlock Study Desk</button>
        </form>
        <p className="startup-current-forgot">Forgot password?</p>
        <p className="startup-current-note">This local privacy lock is not synced to other devices.</p>
      </section>
    </main>
  );
}
