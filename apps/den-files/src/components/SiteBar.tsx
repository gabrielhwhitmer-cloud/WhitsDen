export default function SiteBar() {
  return (
    <div className="sitebar" role="navigation" aria-label="Whit’s Den">
      <a className="sitebar-brand" href="/">
        <img src="/assets/logo-256.png" width="30" height="37" alt="" />
        <span>Whit’s Den</span>
      </a>
      <span className="sitebar-links">
        <a href="/denfire/">The Denfire</a>
        <a href="/whits-kits/">Whits Kits</a>
        <a href="/contact/">Contact</a>
      </span>
    </div>
  );
}
