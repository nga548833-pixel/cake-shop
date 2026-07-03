import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCartStore } from '../store/useCartStore';

const Home: React.FC = () => {
  const addToCart = useCartStore((state) => state.addToCart);
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section Begin */}
      <section className="hero">
        <div className="hero__slider owl-carousel">
          <div className="hero__item set-bg" data-setbg="/img/hero/hero-1.jpg">
            <div className="container">
              <div className="row d-flex justify-content-center">
                <div className="col-lg-8">
                  <div className="hero__text">
                    <h2>Làm cho cuộc sống của bạn ngọt ngào hơn qua từng miếng bánh!</h2>
                    <Link to="/shop" className="primary-btn">
                      Sản phẩm của chúng tôi
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hero__item set-bg" data-setbg="/img/hero/hero-1.jpg">
            <div className="container">
              <div className="row d-flex justify-content-center">
                <div className="col-lg-8">
                  <div className="hero__text">
                    <h2>Làm cho cuộc sống của bạn ngọt ngào hơn qua từng miếng bánh!</h2>
                    <Link to="/shop" className="primary-btn">
                      Sản phẩm của chúng tôi
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Hero Section End */}

      {/* About Section Begin */}
      <section className="about spad">
        <div className="container">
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

      {/* Categories Section Begin */}
      <div className="categories">
        <div className="container">
          <div className="row">
            <div className="categories__slider owl-carousel">
              <div className="categories__item">
                <div className="categories__item__icon">
                  <span className="flaticon-029-cupcake-3"></span>
                  <h5>Cupcake</h5>
                </div>
              </div>
              <div className="categories__item">
                <div className="categories__item__icon">
                  <span className="flaticon-034-chocolate-roll"></span>
                  <h5>Butter</h5>
                </div>
              </div>
              <div className="categories__item">
                <div className="categories__item__icon">
                  <span className="flaticon-005-pancake"></span>
                  <h5>Red Velvet</h5>
                </div>
              </div>
              <div className="categories__item">
                <div className="categories__item__icon">
                  <span className="flaticon-030-cupcake-2"></span>
                  <h5>Biscuit</h5>
                </div>
              </div>
              <div className="categories__item">
                <div className="categories__item__icon">
                  <span className="flaticon-006-macarons"></span>
                  <h5>Donut</h5>
                </div>
              </div>
              <div className="categories__item">
                <div className="categories__item__icon">
                  <span className="flaticon-006-macarons"></span>
                  <h5>Cupcake</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Categories Section End */}

      {/* Product Section Begin */}
      <section className="product spad">
        <div className="container">
          <div className="row">
            {products.slice(0, 8).map((product) => (
              <div className="col-lg-3 col-md-6 col-sm-6" key={product.id}>
                <div className="product__item">
                  <div className="product__item__pic set-bg" data-setbg={product.image}>
                    {product.label && (
                      <div className="product__label">
                        <span>{product.label}</span>
                      </div>
                    )}
                  </div>
                  <div className="product__item__text">
                    <h6>
                      <Link to={`/shop-details/${product.id}`}>{product.name}</Link>
                    </h6>
                    <div className="product__item__price">${product.price.toFixed(2)}</div>
                    <div className="cart_add">
                      <a 
                        href="#" 
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart(product, 1);
                          navigate('/shopping-cart');
                        }}
                      >
                        Thêm vào giỏ hàng
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Product Section End */}

      {/* Class Section Begin */}
      <section className="class spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="class__form">
                <div className="section-title">
                  <span>Lớp học làm bánh</span>
                  <h2>
                    Tự tay tạo nên <br />
                    tuyệt tác của riêng bạn
                  </h2>
                </div>
                <form action="#">
                  <input type="text" placeholder="Họ và tên" />
                  <input type="text" placeholder="Số điện thoại" />
                  <select>
                    <option value="">Lớp học cơ bản</option>
                    <option value="">Lớp trang trí</option>
                    <option value="">Lớp nâng cao</option>
                  </select>
                  <input type="text" placeholder="Yêu cầu của bạn" />
                  <button type="submit" className="site-btn">
                    Đăng ký ngay
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="class__video set-bg" data-setbg="/img/class-video.jpg">
            <a href="https://www.youtube.com/watch?v=8PJ3_p7VqHw" className="play-btn video-popup">
              <i className="fa fa-play"></i>
            </a>
          </div>
        </div>
      </section>
      {/* Class Section End */}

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
                <a href="#" className="primary-btn">
                  Gia nhập đội ngũ
                </a>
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
                  <span>Decorater</span>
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
                  <span>Decorater</span>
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
                  <span>Decorater</span>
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
              <div className="col-lg-6">
                <div className="testimonial__item">
                  <div className="testimonial__author">
                    <div className="testimonial__author__pic">
                      <img src="/img/testimonial/ta-1.jpg" alt="" />
                    </div>
                    <div className="testimonial__author__text">
                      <h5>Ophelia Nunez</h5>
                      <span>London</span>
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
                    Tôi đã đặt bánh cho buổi tiệc sinh nhật và mọi người đều khen ngợi. Cảm ơn tiệm bánh đã góp phần làm buổi tiệc thêm trọn vẹn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonial Section End */}

      {/* Instagram Section Begin */}
      <section className="instagram spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 p-0">
              <div className="instagram__text">
                <div className="section-title">
                  <span>Theo dõi chúng tôi trên Instagram</span>
                  <h2>Những khoảnh khắc ngọt ngào được lưu giữ làm kỷ niệm.</h2>
                </div>
                <h5>
                  <i className="fa fa-instagram"></i> @sweetcake
                </h5>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="row">
                <div className="col-lg-4 col-md-4 col-sm-4 col-6">
                  <div className="instagram__pic">
                    <img src="/img/instagram/instagram-1.jpg" alt="" />
                  </div>
                </div>
                <div className="col-lg-4 col-md-4 col-sm-4 col-6">
                  <div className="instagram__pic middle__pic">
                    <img src="/img/instagram/instagram-2.jpg" alt="" />
                  </div>
                </div>
                <div className="col-lg-4 col-md-4 col-sm-4 col-6">
                  <div className="instagram__pic">
                    <img src="/img/instagram/instagram-3.jpg" alt="" />
                  </div>
                </div>
                <div className="col-lg-4 col-md-4 col-sm-4 col-6">
                  <div className="instagram__pic">
                    <img src="/img/instagram/instagram-4.jpg" alt="" />
                  </div>
                </div>
                <div className="col-lg-4 col-md-4 col-sm-4 col-6">
                  <div className="instagram__pic middle__pic">
                    <img src="/img/instagram/instagram-5.jpg" alt="" />
                  </div>
                </div>
                <div className="col-lg-4 col-md-4 col-sm-4 col-6">
                  <div className="instagram__pic">
                    <img src="/img/instagram/instagram-3.jpg" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Instagram Section End */}

      {/* Map Begin */}
      <div className="map">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-7">
              <div className="map__inner">
                <h6>CAO ĐẲNG LÝ THÁI TỔ</h6>
                <ul>
                  <li>3XX7+5CV, Nút giao cầu vượt, Đại Đình, Từ Sơn, Bắc Ninh, Việt Nam</li>
                  <li>http://www.lic.edu.vn/</li>
                  <li>02223755755</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="map__iframe">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14889.536506972263!2d105.95253553826839!3d21.0972465189258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135078c3f98298b%3A0xcbadcffd053de096!2zVHLGsOG7nW5nIENhbyDEkeG6s25nIEzDvSBUaMOhaSBU4buV!5e0!3m2!1svi!2s!4v1778468874312!5m2!1svi!2s"
            height="300"
            style={{ border: 0 }}
            allowFullScreen={true}
            aria-hidden="false"
            tabIndex={0}
            title="map"
          ></iframe>
        </div>
      </div>
      {/* Map End */}
    </>
  );
};

export default Home;