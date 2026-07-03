import React from 'react';
import { Link } from 'react-router-dom';

const Class: React.FC = () => {
  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__text">
                <h2>Lớp học</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__links">
                <Link to="/">Trang chủ</Link>
                <span>Lớp học</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* Class Section Begin */}
      <section className="class-page spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="row">
                {[1, 2, 3, 4, 5, 6].map((id) => (
                  <div className="col-lg-6 col-md-6 col-sm-6" key={id}>
                    <div className="class__item">
                      <div className="class__item__pic set-bg" data-setbg={`/img/class/class-${id}.jpg`}>
                        <div className="label">$35.00</div>
                      </div>
                      <div className="class__item__text">
                        <h5>
                          <Link to="/class">KHÓA HỌC LÀM BÁNH {id}</Link>
                        </h5>
                        <span>Thứ 4, 08 Th4 2020; 6.30pm - 9.30pm</span>
                        <p>Khóa học chuyên nghiệp: chứng chỉ đầu bếp về thực phẩm & rượu (sáu tuần toàn thời gian)</p>
                        <Link to="/class" className="read_more">
                          Xem thêm
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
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
              <div className="class__sidebar">
                <h5>Tự tay làm nên món quà ý nghĩa</h5>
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
        </div>
      </section>
      {/* Class Section End */}
    </>
  );
};

export default Class;
