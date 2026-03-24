import '../style/mainComponent/Content.css';

export default function Content() {
  return (
    <>
      <div className="content-section">
        <div className="content-wrapper">
          <img className="content-bg-image" src="/Images/background.png" />
          <div className="content-section-title">
            <span className="content-section-title__text">اعرف اكثر عن لعبة القيصر</span>
          </div>
          <div className="content-cards-container">

            {/* ── Card 1: Discovery Tour ── */}
            <div className="content-card__title content-card__title--discovery">
              <span className="content-card__title-text content-card__title-text--discovery">جولة الاكتشاف: روما القديمة</span>
            </div>
            <div className="content-card__body content-card__body--discovery">
              <span className="content-card__body-text">استكشف عالم الإمبراطورية الرومانية وكأنه متحف حي ينبض بالحياة في وضع جولة الاكتشاف: روما القديمة، حيث تتعرف على التاريخ والثقافة والمعالم الشهيرة بطريقة تفاعلية وممتعة.</span>
            </div>
            <div className="content-card__cta content-card__cta--discovery">
              <div className="content-card__cta-shadow"></div>
              <div className="content-card__cta-label">
                <span className="content-card__cta-label-text">اعرف المزيد</span>
              </div>
            </div>
            <img className="content-card__image content-card__image--discovery" src="/Images/info_1.png" />

            {/* ── Card 2: Story Creator ── */}
            <div className="content-card__title content-card__title--story">
              <span className="content-card__title-text content-card__title-text--story">قيصر الشرق</span>
            </div>
            <div className="content-card__body content-card__body--story">
              <span className="content-card__body-text content-card__body-text--story">تفاعل مع التاريخ كما لم تفعل من قبل، وانغمس في أعماق الإمبراطورية الرومانية من خلال وضع صانع القصص، الذي يمنحك القدرة على ابتكار مغامراتك الخاصة في قلب روما القديمة. أطلق العنان لإبداعك عبر محرر المهام ونظام الحوارات المتشعبة، حيث تكون قراراتك هي التي تصنع مجرى الأحداث. استكشف قصص اللاعبين الآخرين وعِش روايات جديدة يبدعها مجتمع اللعبة بنفسه.</span>
            </div>
            <div className="content-card__cta content-card__cta--story">
              <div className="content-card__cta-shadow content-card__cta-shadow--story"></div>
              <div className="content-card__cta-label">
                <span className="content-card__cta-label-text content-card__cta-label-text--story">اعرف المزيد</span>
              </div>
            </div>
            <img className="content-card__image content-card__image--story" src="/Images/info_2.png" />

          </div>
        </div>
      </div>
    </>
  );
}