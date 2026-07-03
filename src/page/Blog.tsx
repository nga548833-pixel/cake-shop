import React from 'react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
    }
  };

  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__text">
                <h2>Tin tức</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__links">
                <Link to="/">Trang chủ</Link>
                <span>Tin tức</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* Blog Section Begin */}
      <section className="blog spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              {[1, 2, 3, 4].map((id) => (
                <div className="blog__item" key={id}>
                  <div className="blog__item__pic set-bg" data-setbg={`/img/blog/blog-${id}.jpg`}>
                    <div className="blog__pic__inner">
                      <div className="label">Công thức</div>
                      <ul>
                        <li>
                          Bởi <span>James Myers</span>
                        </li>
                        <li>13 Th11 2020</li>
                        <li>112 Lượt xem</li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog__item__text">
                    <h2>Tiêu đề bài viết {id}</h2>
                    <p>
                      Thảo mộc rất thú vị và dễ trồng. Khi thu hoạch, chúng làm cho những bữa ăn đơn giản nhất cũng trở nên tuyệt vời. 
                      Bằng cách sử dụng các loại thảo mộc trong nấu ăn, bạn có thể dễ dàng thay đổi hương vị của các công thức nấu ăn...
                    </p>
                    <Link to="/blog-details">ĐỌC THÊM</Link>
                  </div>
                </div>
              ))}
              <div className="shop__pagination">
                <a href="#">1</a>
                <a href="#">2</a>
                <a href="#">3</a>
                <a href="#">
                  <span className="arrow_carrot-right"></span>
                </a>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="blog__sidebar">
                <div className="blog__sidebar__search">
                  <form action="#">
                    <input type="text" placeholder="Nhập từ khóa" />
                    <button type="submit">
                      <i className="fa fa-search"></i>
                    </button>
                  </form>
                </div>
                <div className="blog__sidebar__item">
                  <h5>Theo dõi tôi</h5>
                  <div className="blog__sidebar__social">
                    <a href="#">
                      <i className="fa fa-facebook"></i>
                    </a>
                    <a href="#">
                      <i className="fa fa-twitter"></i>
                    </a>
                    <a href="#">
                      <i className="fa fa-youtube-play"></i>
                    </a>
                    <a href="#">
                      <i className="fa fa-instagram"></i>
                    </a>
                  </div>
                </div>
                <div className="blog__sidebar__item">
                  <h5>Bài viết phổ biến</h5>
                  <div className="blog__sidebar__recent">
                    <Link to="/blog-details" className="blog__sidebar__recent__item">
                      <div className="blog__sidebar__recent__item__pic">
                        <img src="/img/blog/br-1.jpg" alt="" />
                      </div>
                      <div className="blog__sidebar__recent__item__text">
                        <h4>Bí quyết nấu rau củ</h4>
                        <span>13 Th11 2020</span>
                      </div>
                    </Link>
                    <Link to="/blog-details" className="blog__sidebar__recent__item">
                      <div className="blog__sidebar__recent__item__pic">
                        <img src="/img/blog/br-2.jpg" alt="" />
                      </div>
                      <div className="blog__sidebar__recent__item__text">
                        <h4>Những lầm tưởng về BBQ làm bạn thất vọng</h4>
                        <span>13 Th11 2020</span>
                      </div>
                    </Link>
                    <Link to="/blog-details" className="blog__sidebar__recent__item">
                      <div className="blog__sidebar__recent__item__pic">
                        <img src="/img/blog/br-3.jpg" alt="" />
                      </div>
                      <div className="blog__sidebar__recent__item__text">
                        <h4>Tiết kiệm tiền theo cách nấu Crock Pot</h4>
                        <span>13 Th11 2020</span>
                      </div>
                    </Link>
                    <Link to="/blog-details" className="blog__sidebar__recent__item">
                      <div className="blog__sidebar__recent__item__pic">
                        <img src="/img/blog/br-4.jpg" alt="" />
                      </div>
                      <div className="blog__sidebar__recent__item__text">
                        <h4>Mẹo nướng cho những ngày hè oi ả</h4>
                        <span>13 Th11 2020</span>
                      </div>
                    </Link>
                    <Link to="/blog-details" className="blog__sidebar__recent__item">
                      <div className="blog__sidebar__recent__item__pic">
                        <img src="/img/blog/br-5.jpg" alt="" />
                      </div>
                      <div className="blog__sidebar__recent__item__text">
                        <h4>Kỹ thuật nướng BBQ: Hai phương pháp đáng cân nhắc</h4>
                        <span>13 Th11 2020</span>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="blog__sidebar__item">
                  <h5>Danh mục</h5>
                  <div className="blog__sidebar__item__categories">
                    <ul>
                      <li>
                        <a href="#">
                          Công thức <span>36</span>
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          Hướng dẫn <span>18</span>
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          Tin tức <span>09</span>
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          Video <span>12</span>
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          Xu hướng <span>27</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="blog__sidebar__item">
                  <h5>Bản tin</h5>
                  {isSubscribed ? (
                    <p style={{ color: '#f08632', fontWeight: 'bold', marginTop: '10px' }}>
                      Đăng ký thành công!
                    </p>
                  ) : (
                    <>
                      <p>Đăng ký nhận bản tin để nhận những cập nhật mới nhất của chúng tôi.</p>
                      <form onSubmit={handleSubscribe}>
                        <input
                          type="email"
                          placeholder="Email của bạn"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                        <label htmlFor="agg">
                          Tôi đồng ý với các điều khoản & điều kiện
                          <input type="checkbox" id="agg" required />
                          <span className="checkmark"></span>
                        </label>
                        <button type="submit" className="site-btn">
                          Đăng ký
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Blog Section End */}
    </>
  );
};

export default Blog;
