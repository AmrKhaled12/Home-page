import '../style/mainComponent/ServerContent.css';

export default function ServerContent() {
  return (
    <>
      <div className="servers-page">
        <div className="servers-section-shadow">
          <div className="servers-cards-container">

            {/* ── Server Card: العقرب ── */}
            <div className="server-card server-card--scorpion">
              <div className="server-card__bg"></div>
              <div className="server-card__title">
                <span className="server-card__title-text">العقرب</span>
              </div>
              <img className="server-card__image" src="/Images/server_1.png" />
            </div>

            {/* ── Server Card: الاسد ── */}
            <div className="server-card server-card--lion">
              <div className="server-card__bg server-card__bg--lion"></div>
              <div className="server-card__title server-card__title--lion">
                <span className="server-card__title-text">الاسد</span>
              </div>
              <img className="server-card__image" src="/Images/server_2.png" />
            </div>

          </div>

          {/* Section heading */}
          <div className="servers-section-title">
            <span className="servers-section-title__text">قائمة السيرفرات</span>
          </div>

        </div>
      </div>
    </>
  );
}