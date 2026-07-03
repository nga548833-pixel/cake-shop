import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__text">
                <h2>Giới thiệu</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__links">
                <Link to="/">Trang chủ</Link>
                <span>Giới thiệu</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* About Section Begin */}
      <section className="about spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="about__video set-bg" data-setbg="/img/about-video.jpg">
                <a
                  href="https://www.youtube.com/watch?v=ptMPdWxhfK8"
                  className="play-btn video-popup"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa fa-play"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <div className="about__text">
                <div className="section-title">
                  <span>Về Tiệm Bánh</span>
                  <h2>Những chiếc bánh tuyệt vời từ tâm huyết của chúng tôi!</h2>
                </div>
                <p>
                  "Tiệm Bánh" là một thương hiệu bắt đầu từ một doanh nghiệp gia đình nhỏ. 
                  Chúng tôi luôn nỗ lực mang đến những hương vị tinh tế nhất cho khách hàng.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="about__bar">
                <div className="about__bar__item">
                  <p>Thiết kế bánh</p>
                  <div id="bar1" className="barfiller">
                    <div className="tipWrap">
                      <span className="tip"></span>
                    </div>
                    <span className="fill" data-percentage="95"></span>
                  </div>
                </div>
                <div className="about__bar__item">
                  <p>Lớp học làm bánh</p>
                  <div id="bar2" className="barfiller">
                    <div className="tipWrap">
                      <span className="tip"></span>
                    </div>
                    <span className="fill" data-percentage="80"></span>
                  </div>
                </div>
                <div className="about__bar__item">
                  <p>Công thức làm bánh</p>
                  <div id="bar3" className="barfiller">
                    <div className="tipWrap">
                      <span className="tip"></span>
                    </div>
                    <span className="fill" data-percentage="90"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* About Section End */}

      {/* Testimonial Section Begin */}
      <section className="testimonial spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="section-title">
                <span>Cảm nhận khách hàng</span>
                <h2>Khách hàng nói gì về chúng tôi</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="testimonial__slider owl-carousel">
              <div className="col-lg-6">
                <div className="testimonial__item">
                  <div className="testimonial__author">
                    <div className="testimonial__author__pic">
                      <img src="/img/testimonial/ta-1.jpg" alt="" />
                    </div>
                    <div className="testimonial__author__text">
                      <h5>Kerry D.Silva</h5>
                      <span>New York</span>
                    </div>
                  </div>
                  <div className="rating">
                    <span className="icon_star"></span>
                    <span className="icon_star"></span>
                    <span className="icon_star"></span>
                    <span className="icon_star"></span>
                    <span className="icon_star-half_alt"></span>
                  </div>
                  <p>
                    Bánh ở đây thực sự tuyệt vời! Tôi rất ấn tượng với cách trang trí và hương vị tinh tế của từng chiếc cupcake. Chắc chắn sẽ quay lại!
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="testimonial__item">
                  <div className="testimonial__author">
                    <div className="testimonial__author__pic">
                      <img src="/img/testimonial/ta-2.jpg" alt="" />
                    </div>
                    <div className="testimonial__author__text">
                      <h5>Kerry D.Silva</h5>
                      <span>New York</span>
                    </div>
                  </div>
                  <div className="rating">
                    <span className="icon_star"></span>
                    <span className="icon_star"></span>
                    <span className="icon_star"></span>
                    <span className="icon_star"></span>
                    <span className="icon_star-half_alt"></span>
                  </div>
                  <p>
                    Dịch vụ khách hàng rất tốt, nhân viên nhiệt tình tư vấn. Bánh giao đến vẫn còn tươi ngon và đẹp mắt. Rất hài lòng!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonial Section End */}

      {/* Team Section Begin */}
      <section className="team spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-7 col-md-7 col-sm-7">
              <div className="section-title">
                <span>Đội ngũ của chúng tôi</span>
                <h2>Thợ bánh ngọt ngào</h2>
              </div>
            </div>
            <div className="col-lg-5 col-md-5 col-sm-5">
              <div className="team__btn">
                <Link to="/contact" className="primary-btn">
                  Gia nhập đội ngũ
                </Link>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="team__item set-bg" data-setbg="/img/team/team-1.jpg">
                <div className="team__item__text">
                  <h6>Randy Butler</h6>
                  <span>Người trang trí</span>
                  <div className="team__item__social">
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
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="team__item set-bg" data-setbg="/img/team/team-2.jpg">
                <div className="team__item__text">
                  <h6>Randy Butler</h6>
                  <span>Người trang trí</span>
                  <div className="team__item__social">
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
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="team__item set-bg" data-setbg="/img/team/team-3.jpg">
                <div className="team__item__text">
                  <h6>Randy Butler</h6>
                  <span>Người trang trí</span>
                  <div className="team__item__social">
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
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="team__item set-bg" data-setbg="/img/team/team-4.jpg">
                <div className="team__item__text">
                  <h6>Randy Butler</h6>
                  <span>Người trang trí</span>
                  <div className="team__item__social">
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
            </div>
          </div>
        </div>
      </section>
      {/* Team Section End */}
    </>
  );
};

export default About;