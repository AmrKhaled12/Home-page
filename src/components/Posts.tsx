import '../style/mainComponent/Posts.css';
export default function Posts() {
  return (
    <>
      <div className="posts-page">
        <div className="posts-section-shadow">
          <div className="posts-content-wrapper">
            <div className="posts-cards-list">

              {/* ====== Card 0 ====== */}
              <div className="post-card">
                <div className="post-card__blur-overlay"></div>
                <div className="post-card__gradient-border"></div>
                <div className="post-card__date"><span className="post-card__date-text">19 فبراير 2026</span></div>
                <div className="post-card__title"><span className="post-card__title-text">التقط أقوى لحظة في مسابقة التصوير داخل لعبة &quot;قيصر الشرق&quot;</span></div>
                <div className="post-card__body-wrapper">
                  <div className="post-card__body-text"><span className="post-card__body-text-span">شارك بأفضل لقطة من داخل اللعبة للحصول على فرصة للفوز بجوائز مميزة، منها اشتراك مميز لمدة عام داخل اللعبة، عملات ذهبية حصرية، وعناصر أسطورية نادرة تميزك بين اللاعبين.</span></div>
                </div>
                <div className="post-card__cta">
                  <div className="post-card__cta-label"><span className="post-card__cta-label-text">اقرأ المزيد</span></div>
                  <div className="post-card__cta-arrow">
                    <div className="post-card__cta-arrow-fill">
                      <div className="post-card__cta-arrow-icon">
                        <img className="post-card__cta-arrow-vector" src='/Images/arrow_1.png'></img>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="post-card__meta-divider"></div>
                <div className="post-card__read-time"><span className="post-card__read-time-text">3 دقائق قراءة</span></div>
                <div className="post-card__thumbnail">
                  <img className="post-card__thumbnail-img" src="/Images/slider_2.png" alt="" />
                </div>
              </div>

              {/* ====== Card 1 ====== */}
              <div className="post-card post-card--1">
                <div className="post-card__blur-overlay post-card__blur-overlay--1"></div>
                <div className="post-card__gradient-border post-card__gradient-border--1">
                  <div className="post-card__date post-card__date--1"><span className="post-card__date-text">15 ديسمبر 2026</span></div>
                  <div className="post-card__title post-card__title--1"><span className="post-card__title-text">العرض التشويقي لعطلة اللعب المجانية | قيصر الشرق</span></div>
                  <div className="post-card__meta-divider post-card__meta-divider--1"></div>
                  <div className="post-card__read-time post-card__read-time--1"><span className="post-card__read-time-text">37 دقائق قراءة</span></div>
                  <div className="post-card__cta post-card__cta--1">
                    <div className="post-card__cta-label post-card__cta-label--1"><span className="post-card__cta-label-text">شاهد الآن</span></div>
                    <div className="post-card__cta-arrow post-card__cta-arrow--1">
                      <div className="post-card__cta-arrow-fill post-card__cta-arrow-fill--1">
                        <div className="post-card__cta-arrow-icon post-card__cta-arrow-icon--1">
                          <img className="post-card__cta-arrow-vector post-card__cta-arrow-vector--1" src='/Images/arrow_1.png'></img>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="post-card__thumbnail post-card__thumbnail--1">
                  <img className="post-card__thumbnail-img post-card__thumbnail-img--1" src="/Images/Frame_4.png" alt="" />
                </div>
                <div className="post-card__body-wrapper post-card__body-wrapper--1">
                  <div className="post-card__body-text post-card__body-text--1"><span className="post-card__body-text-span">شاهد الآن واستعد لخوض أعظم المعارك وبناء إمبراطوريتك المجيدة.</span></div>
                </div>
              </div>

              {/* ====== Card 2 ====== */}
              <div className="post-card post-card--2">
                <div className="post-card__blur-overlay post-card__blur-overlay--2"></div>
                <div className="post-card__gradient-border post-card__gradient-border--2">
                  <div className="post-card__date post-card__date--2"><span className="post-card__date-text">14 ديسمبر 2026</span></div>
                  <div className="post-card__title post-card__title--2"><span className="post-card__title-text">قيصر الشرق – يوميات المطورين</span></div>
                  <div className="post-card__meta-divider post-card__meta-divider--2"></div>
                  <div className="post-card__cta post-card__cta--2">
                    <div className="post-card__cta-label"><span className="post-card__cta-label-text--2">شاهد الآن</span></div>
                    <div className="post-card__cta-arrow post-card__cta-arrow--2">
                      <div className="post-card__cta-arrow-fill post-card__cta-arrow-fill--2">
                        <div className="post-card__cta-arrow-icon post-card__cta-arrow-icon--2">
                          <img className="post-card__cta-arrow-vector post-card__cta-arrow-vector--2" src='/Images/arrow_1.png'></img>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="post-card__body-wrapper post-card__body-wrapper--2">
                    <div className="post-card__body-text post-card__body-text--2"><span className="post-card__body-text-span">اكتشف أسرار تطوير اللعبة وكيف تم بناء عالم الإمبراطورية والمعارك الأسطورية من خلف الكواليس.</span></div>
                  </div>
                </div>
                <div className="post-card__thumbnail post-card__thumbnail--2">
                  <img className="post-card__thumbnail-img post-card__thumbnail-img--2" src="/Images/Frame_5.png" alt="" />
                </div>
              </div>
            </div>

            <div className="posts-nav-btn-prev">
              <img className="posts-nav-btn-prev__inner" src="/Images/arrow_1.png" alt="prev" />
            </div>

            {/* All-news link */}
            <div className="posts-all-news-link">
              <div className="posts-all-news-link__shadow"></div>
              <div className="posts-all-news-link__inner">
                <div className="posts-all-news-link__label"><span className="posts-all-news-link__label-text">كل الاخبار</span></div>
                <div className="posts-all-news-link__arrow-wrapper">
                  <div className="posts-all-news-link__arrow-fill">
                    <div className="posts-all-news-link__arrow-icon">
                      <img className="posts-all-news-link__arrow-vector" src="/Images/arrow_1.png" alt="arrow" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="posts-section-title"><span className="posts-section-title__text">اخر الاخبار</span></div>

        </div>
      </div>
    </>
  );
}
