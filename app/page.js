import { Envelope } from './envelope';
import { Countdown, Light } from './extras';
import { Art, Hero } from './hero';
import { GuestName, Petals, Reveal } from './live';
import { Music } from './music';
import { RingVideo } from './ring-video'; // the drawn couple version is RingScene in ./ring-scene

// Same link as the QR code printed on the card.
const MAP = 'https://www.google.com/maps/search/?api=1&query=Shravan+Sukhdham+Panchvati%2C+Gambhoi-Bhiloda+Road%2C+Punasan%2C+Himmatnagar%2C+Sabarkantha%2C+Gujarat+383240';

export default function Page() {
  return (
    <>
      <Envelope />
      <Music />
      <Light />
      <Petals />
      <Reveal />

      <main className="card">
        <i className="rail l" /><i className="rail r" />

        <Hero />

        <div className="wrap">
          <div className="guest reveal">
            <Art name="vine" className="vine tl" /><Art name="vine" className="vine tr" />
            <Art name="vine" className="vine bl" /><Art name="vine" className="vine br" />
            <span className="guest-label">સ્નેહી શ્રી</span>
            <GuestName />
          </div>

          <section className="reveal">
            <h1>સગાઈ રસમ</h1>
            <div className="sprigs"><Art name="sprig" /><Art name="sprig" className="flip" /></div>
            <div className="text intro">
              <p>કુળદેવી શ્રી બ્રહ્માણી માતાજીની અસીમ કૃપા અને વડીલોના શુભાશીર્વાદથી...</p>
              <p>અમારા પરિવાર માટેના આ આનંદમય અને મંગલમય અવસરે જણાવતાં</p>
              <p>અત્યંત હર્ષ અને આનંદની લાગણી અનુભવીએ છીએ કે,</p>
            </div>
          </section>

          <div className="stage clip reveal"><div className="stage-in"><RingVideo /></div></div>

          <section className="families text">
            <div className="reveal">
              <p>અ. સૌ. દક્ષાબેન તથા</p>
              <b>શ્રી પ્રવિણભાઈ નારાયણભાઈ પ્રજાપતિ</b>
              <p>(તલોદ) ની સુપુત્રી</p>
              <p className="name">ચિ. ઋત્વી</p>
            </div>
            <div className="sang reveal"><Art name="flourish" />સંગ<Art name="flourish" /></div>
            <div className="reveal">
              <p>અ. સૌ. ભાવનાબેન તથા</p>
              <b>શ્રી પ્રકાશચંદ્ર મગનભાઈ પ્રજાપતિ</b>
              <p>(પુનાસણ નિવાસી) ના સુપુત્ર</p>
              <p className="name">ચિ. ચિંતન</p>
            </div>
          </section>

          <section className="invite text reveal">
            <p>ના શુભ સગાઈ રસમ પ્રસંગે આપશ્રીને સહપરિવાર પધારવા ભાવભર્યું હાર્દિક આમંત્રણ પાઠવીએ છીએ.</p>
            <p>આ મંગલમય પ્રસંગે આપની ઉપસ્થિતિ અને આશીર્વાદ નવયુગલના જીવનની નવી શરૂઆતને વધુ યાદગાર બનાવશે.</p>
          </section>

          <section className="events">
            <div className="event reveal">
              <h2>સગાઈ રસમ સમારંભ</h2>
              <p>તારીખ: ૧૭ જાન્યુઆરી ૨૦૨૭, રવિવાર</p>
              <p>સમય: સવારે ૯:૩૦ કલાકે</p>
            </div>
            <div className="event reveal">
              <h2>ભોજન સમારંભ</h2>
              <p>તારીખ: ૧૭ જાન્યુઆરી ૨૦૨૭, રવિવાર</p>
              <p>સમય: બપોરે ૧૨:૩૦ કલાકે</p>
            </div>
          </section>

          <Countdown />

          <section className="venue text">
            <div className="reveal">
              <h2>સ્થળ</h2>
              <b>શ્રવણ સુખધામ 'પંચવટી'</b>
              <p>ગાંભોઈ–ભિલોડા રોડ,</p>
              <p>મુ. પુનાસણ, તા. હિંમતનગર,</p>
              <p>જી. સાબરકાંઠા, ગુજરાત – ૩૮૩૨૪૦.</p>
              <p className="contact">સંપર્ક: <span className="nowrap"><a href="tel:+919925149240">૯૯૨૫૧૪૯૨૪૦</a> | <a href="tel:+919825149240">૯૮૨૫૧૪૯૨૪૦</a></span></p>
            </div>
            <div className="icons reveal"><Art name="pin" /><Art name="kalash-line" /></div>
            <a className="qr reveal" href={MAP} target="_blank" rel="noreferrer">
              <Art name="qr" ext="png" alt="QR" />
              <span>શુભ પ્રસંગ નું સ્થળ</span>
            </a>
          </section>

          <section className="host text reveal">
            <h2>નિમંત્રક</h2>
            <b>શ્રી પ્રવિણભાઈ નારાયણભાઈ પ્રજાપતિ</b>
            <p>અને સમસ્ત પરિવાર</p>
            <p>મુ. તલોદ, તા. તલોદ, જી. સાબરકાંઠા</p>
            <p className="closing">ડિજિટલ આમંત્રણનો સ્વીકાર કરી પ્રસંગની શોભા વધારવા વિનંતી.</p>
          </section>
        </div>

        <div className="foot" aria-hidden="true">
          <Art name="roses" className="roses" />
          <div className="mirror"><Art name="roses" className="roses" /></div>
          <div className="foot-line"><Art name="footer" /></div>
        </div>
      </main>
    </>
  );
}
