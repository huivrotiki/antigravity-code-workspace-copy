export default function AdminFontSelector({ toast }) {
  const handleHeadingFont = (e) => {
    document.documentElement.style.setProperty('--sans', e.target.value);
    toast?.('Heading font changed');
  };

  const handleBodyFont = (e) => {
    document.documentElement.style.setProperty('--serif', e.target.value);
    toast?.('Body font changed');
  };

  return (
    <div className="acr" style={{ marginTop: '20px' }}>
      <div className="aci">
        <label className="adm-lbl" htmlFor="headingFontSelect">Heading Font</label>
        <select className="em-sel" id="headingFontSelect" style={{ marginTop: '5px', width: '100%' }} onChange={handleHeadingFont}>
          <option value="'Syne', sans-serif">Syne (default)</option>
          <option value="'Bebas Neue', sans-serif">Bebas Neue (ultrabold)</option>
          <option value="'Space Grotesk', sans-serif">Space Grotesk</option>
        </select>
      </div>
      <div className="aci">
        <label className="adm-lbl" htmlFor="fontSelect">Body Font</label>
        <select className="em-sel" id="fontSelect" style={{ marginTop: '5px', width: '100%' }} onChange={handleBodyFont}>
          <option value="'Cormorant Garamond', georgia, serif">Cormorant Garamond</option>
          <option value="'Playfair Display', georgia, serif">Playfair Display</option>
          <option value="'Space Grotesk', sans-serif">Space Grotesk</option>
        </select>
      </div>
    </div>
  );
}
