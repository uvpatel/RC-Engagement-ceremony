// Top of the card. Used by the page and, in miniature, by the card inside the envelope.
export const Art = ({ name, className, alt = '', ext = 'webp' }) => (
  <img src={`/art/${name}.${ext}`} className={className} alt={alt} />
);

const Side = ({ right }) => (
  <div className={right ? 'side r' : 'side'}>
    <Art name="arch" />
    <Art name="garland" className="garland" />
    <Art name="bell" className="bell" />
  </div>
);

export const Hero = () => (
  <header>
    <Side /><Side right />
    <div className="gods">
      <div className="kalash"><Art name="kalash" /></div>
      <div className="ganesh"><div className="halo" /><Art name="ganesh" alt="શ્રી ગણેશ" /></div>
      <div className="kalash"><Art name="kalash" className="flip" /></div>
    </div>
    <div className="mantra">
      <p>॥ શ્રી ગણેશાય નમઃ ॥</p>
      <p>॥ જય શ્રી બ્રહ્માણી માતાજી ॥</p>
    </div>
  </header>
);
