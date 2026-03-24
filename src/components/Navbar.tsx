import '../style/mainComponent/Navbar.css';
export default function Navbar() {
    return (
        <>
        <div className="navbar">
      <div className="navbar-menu">

        <div className="navbar-item">
          <img className="navbar-border-left" src="/Images/header_left.png" />
          <span className="navbar-item-text">الترتيب</span>
          <img className="navbar-border-right" src="/Images/header_right.png" />
        </div>

        <div className="navbar-item">
          <img className="navbar-border-left" src="/Images/header_left.png" />
          <span className="navbar-item-text">شراء المواد</span>
          <img className="navbar-border-right" src="/Images/header_right.png" />
        </div>

        <div className="navbar-item">
          <img className="navbar-border-left" src="/Images/header_left.png" />
          <span className="navbar-item-text">المنتدي</span>
          <img className="navbar-border-right" src="/Images/header_right.png" />
        </div>

        <div className="navbar-item">
          <img className="navbar-border-left" src="/Images/header_left.png" />
          <span className="navbar-item-text">الرئيسية</span>
          <img className="navbar-border-right" src="/Images/header_right.png" />
        </div>

      </div>
    </div>


        </>
    )

}