import "../style/mainComponent/SignIn.css";

export default function SignIn() {
  return (
    <>
      <div className="page-wrapper">
        <img
          className="bg-image-bottom"
          src="/Images/signin_background.png"
        />
        <div className="card-wrapper">
          <div className="card-inner">
            <div className="hero-images-container">
              <img className="hero-logo" src="/Images/border.png" />
              <img
                className="hero-illustration"
                src="/Images/game_logo.png"
              />
            </div>
            <div className="form-panel">
              <div className="form-content">
                <div className="form-header">
                  <div className="header-row">
                    <div className="signin-title-wrapper">
                      <span className="signin-title">تسجيل الدخول</span>
                    </div>
                    <span className="register-label">التسجيل أو </span>
                  </div>
                </div>

                <div className="form-body">
                  <div className="inputs-group">
                    <div className="input-row">
                      <div className="input-field-wrapper">
                        <div className="input-bg">
                          <div className="input-field">
                            <div className="input-autofill-fix">
                              <span className="input-placeholder">عنوان البريد الإلكتروني</span>
                            </div>
                          </div>
                          <img className="input-icon-email" src="/Images/email.png" />
                        </div>
                      </div>
                    </div>

                    <div className="divider-spacer" />

                    <div className="input-row">
                      <div className="input-field-wrapper">
                        <div className="input-bg">
                          <div className="input-field input-field--password">
                            <div className="input-autofill-fix">
                              <span className="input-placeholder">كلمة المرور</span>
                            </div>
                          </div>
                          <img className="input-icon-password" src="/Images/password.png" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="terms-row">
                    <div className="terms-container">
                      <img className="checkbox-icon" src="/Images/checkbox.png" />
                      <span className="terms-text">من خلال التسجيل، فإنّك توافق على شروط الخدمة </span>
                      <span className="terms-separator">, </span>
                      <div className="terms-link terms-link--privacy">
                        <span className="terms-link-word">سياسة الخصوصية و اتفاقية ترخيص المستخدم النهائى</span>
                      </div>
                    </div>
                  </div>

                  <div className="submit-row">
                    <div className="submit-btn" data-variant="1">
                      <span className="submit-btn-label">التالي</span>
                    </div>
                  </div>

                  <div className="social-login-row">
                    <div className="social-login-label-wrapper">
                      <span className="social-login-label">أو سجِّل باستخدام:</span>
                    </div>
                    <img className="social-btn social-btn--facebook" src="/Images/facebook icon.png" />
                    <img className="social-btn social-btn--google" src="/Images/google_icon.png" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}