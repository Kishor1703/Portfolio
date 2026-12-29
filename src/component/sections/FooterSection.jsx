export default function FooterSection({ navItems, scrollToSection }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <span className="grad-text">Kishor Kumar S</span>
      </div>

      <div className="footer-links">
        {navItems.map((item) => (
          <button type="button" key={item} className="footer-link" onClick={() => scrollToSection(item)}>
            {item}
          </button>
        ))}
      </div>
    </footer>
  );
}
