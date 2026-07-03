import React from 'react';
import { Link } from 'react-router-dom';

const Wishlist: React.FC = () => {
  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__text">
                <h2>Danh sách yêu thích</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__links">
                <Link to="/">Trang chủ</Link>
                <span>Danh sách yêu thích</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* Wishlist Section Begin */}
      <section className="wishlist spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="wishlist__cart__table">
                <table>
                  <thead>
                    <tr>
                      <th>Sản phẩm</th>
                      <th>Đơn giá</th>
                      <th>Tình trạng</th>
                      <th></th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4].map((id) => (
                      <tr key={id}>
                        <td className="product__cart__item">
                          <div className="product__cart__item__pic">
                            <img src={`/img/shop/cart/cart-${id}.jpg`} alt="" />
                          </div>
                          <div className="product__cart__item__text">
                            <h6>Sản phẩm {id}</h6>
                          </div>
                        </td>
                        <td className="cart__price">$ 15.00</td>
                        <td className="cart__stock">Còn hàng</td>
                        <td className="cart__btn">
                          <Link to="/shopping-cart" className="primary-btn">
                            Thêm vào giỏ hàng
                          </Link>
                        </td>
                        <td className="cart__close">
                          <span className="icon_close"></span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Wishlist Section End */}
    </>
  );
};

export default Wishlist;
