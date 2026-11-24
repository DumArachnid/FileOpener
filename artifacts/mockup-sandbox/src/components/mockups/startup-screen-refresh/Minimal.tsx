import "./_group.css";

export function Minimal() {
  return (
    <main className="startup-preview startup-minimal">
      <div className="startup-minimal-battery">45%</div>
      <section className="startup-minimal-content" aria-label="Minimal Study Desk sign-in">
        <p className="startup-minimal-date">Monday, November 23</p>
        <p className="startup-minimal-time" aria-label="11:45">23:45</p>
        <input className="startup-minimal-username" defaultValue="DumArachnid" aria-label="Local account name" />
        <form className="startup-minimal-form-row">
          <input className="startup-minimal-password" type="password" placeholder="Password" aria-label="Password" />
          <button className="startup-minimal-submit" type="submit" aria-label="Unlock Study Desk">→</button>
        </form>
        <button className="startup-minimal-forgot" type="button">Forgot password?</button>
      </section>
      <div className="startup-minimal-footer">Study Desk · Local privacy sign-in</div>
    </main>
  );
}
