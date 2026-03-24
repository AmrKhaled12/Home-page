import '../style/mainComponent/Footer.css';

export default function Footer() {
  return (
    <>
      <div className="footer-bar">
        <div className="footer-inner">

          {/* ── Exclusive Offers ── */}
          <div className="footer-offers">
            <div className="footer-offers__label">
              <span className="footer-offers__label-text">احصل علي عروضنا الحصريه</span>
            </div>
            <div className="footer-offers__paypal-logo">
              <img className="footer-offers__paypal-icon" src="/Images/PayPal_Logo.png" alt="PayPal Logo" />
            </div>
            <img className="footer-offers__vodafone-logo" src="/Images/vodafone.png" alt="Vodafone Logo" />
          </div>

          {/* ── Follow Us ── */}
          <div className="footer-social">
            <div className="footer-social__label">
              <span className="footer-social__label-text">تابعنا :</span>
            </div>
            <div className="footer-social__btn footer-social__btn--twitter">
              <div className="footer-social__btn-shadow"></div>
              <img className="footer-social__btn-icon footer-social__btn-icon--twitter" src="/Images/twetter.png" alt="Twitter Logo" />
            </div>
            <div className="footer-social__btn footer-social__btn--facebook">
              <div className="footer-social__btn-shadow footer-social__btn-shadow--facebook"></div>
              <img className="footer-social__btn-icon footer-social__btn-icon--facebook" src="/Images/facebook.png" alt="Facebook Logo" />
            </div>
            <div className="footer-social__btn footer-social__btn--youtube">
              <div className="footer-social__btn-shadow footer-social__btn-shadow--youtube"></div>
              <img className="footer-social__btn-icon footer-social__btn-icon--youtube" src="/Images/youtube_icon.png" alt="YouTube Logo" />
            </div>
          </div>

          {/* ── Copyright ── */}
          <div className="footer-copyright">
            <div className="footer-copyright__label">
              <span className="footer-copyright__label-text">حقوق التصميم محفوظة</span>
            </div>
            <div className="footer-copyright__brand">
              <span className="footer-copyright__brand-text">قيصر الشرق</span>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}