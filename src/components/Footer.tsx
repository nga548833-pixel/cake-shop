import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const [subscribed, setSubscribed] = React.useState(false);
  const [email, setEmail] = React.useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <>
      {/* Footer Section Begin */}
      <footer className="footer set-bg" data-setbg="/img/footer-bg.jpg">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="footer__widget">
                <h6>GIỜ LÀM VIỆC</h6>
                <ul>
                  <li>Thứ Hai - Thứ Sáu: 08:00 am – 20:00 pm</li>
                  <li>Thứ Bảy: 10:00 am – 17:00 pm</li>
                  <li>Chủ Nhật: 10:00 am – 17:00 pm</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="footer__about">
                <div className="footer__logo">
                  <Link to="/">
                    <img src="/img/footer-logo.png" alt="" />
                  </Link>
                </div>
                <p>
                  Tiệm bánh ngọt mang phong cách hiện đại, mang đến cho bạn những hương vị tuyệt vời nhất từ những nguyên liệu tươi ngon mỗi ngày.
                </p>
                <div className="footer__social">
                  <a href="#">
                    <i className="fa fa-facebook"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-twitter"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-instagram"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-youtube-play"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="footer__newslatter">
                <h6>Đăng ký nhận tin</h6>
                <p>Nhận những cập nhật và ưu đãi mới nhất từ chúng tôi.</p>
                {subscribed ? (
                  <p style={{ color: '#f08632', fontWeight: 'bold' }}>
                    Cảm ơn bạn đã đăng ký, chúng tôi sẽ phản hồi sớm nhất để bạn có thể nhận được những ưu đãi mới nhất từ cửa hàng.
                  </p>
                ) : (
                  <form onSubmit={handleSubscribe}>
                    <input 
                      type="email" 
                      placeholder="Email của bạn" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <button type="submit">
                      <i className="fa fa-send-o"></i>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="copyright">
          <div className="container">
            <div className="row">
              <div className="col-lg-7">
                <p className="copyright__text text-white">
                  Bản quyền &copy;{new Date().getFullYear()} Bảo lưu mọi quyền | Trang web này được thực hiện bởi{' '}
                  <i className="fa fa-heart" aria-hidden="true"></i> bởi{' '}
                  <a href="https://colorlib.com" target="_blank" rel="noreferrer">
                    Nga 
                  </a>
                </p>
              </div>
              <div className="col-lg-5">
                <div className="copyright__widget">
                  <ul>
                    <li>
                      <a href="#">Chính sách bảo mật</a>
                    </li>
                    <li>
                      <a href="#">Điều khoản & Điều kiện</a>
                    </li>
                    <li>
                      <a href="#">Sơ đồ trang web</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* Footer Section End */}

      {/* Search Begin */}
      <div className="search-model">
        <div className="h-100 d-flex align-items-center justify-content-center">
          <div className="search-close-switch">+</div>
          <form className="search-model-form">
            <input type="text" id="search-input" placeholder="Tìm kiếm tại đây....." />
          </form>
        </div>
      </div>
      {/* Search End */}
    </>
  );
};

export default Footer;