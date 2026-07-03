import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';

const ShoppingCart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCartStore();

  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__text">
                <h2>Giỏ hàng</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__links">
                <Link to="/">Trang chủ</Link>
                <span>Giỏ hàng</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* Shopping Cart Section Begin */}
      <section className="shopping-cart spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="shopping__cart__table">
                {cart.length === 0 ? (
                  <div className="text-center py-5">
                    <h4>Giỏ hàng của bạn đang trống</h4>
                    <Link to="/shop" className="primary-btn mt-4">Đi tới cửa hàng</Link>
                  </div>
                ) : (
                  <table>
                    <thead>
                      <tr>
                        <th>Sản phẩm</th>
                        <th>Số lượng</th>
                        <th>Thành tiền</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map((item) => (
                        <tr key={item.id}>
                          <td className="product__cart__item">
                            <div className="product__cart__item__pic">
                              <img src={item.image} alt={item.name} style={{ width: '90px' }} />
                            </div>
                            <div className="product__cart__item__text">
                              <h6>{item.name}</h6>
                              <h5>${item.price.toFixed(2)}</h5>
                            </div>
                          </td>
                          <td className="quantity__item">
                            <div className="quantity">
                              <div className="pro-qty">
                                <span className="dec qtybtn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</span>
                                <input type="text" value={item.quantity} readOnly />
                                <span className="inc qtybtn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</span>
                              </div>
                            </div>
                          </td>
                          <td className="cart__price">$ {(item.price * item.quantity).toFixed(2)}</td>
                          <td className="cart__close">
                            <span className="icon_close" onClick={() => removeFromCart(item.id)}></span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              <div className="row">
                <div className="col-lg-6 col-md-6 col-sm-6">
                  <div className="continue__btn">
                    <Link to="/shop">Tiếp tục mua sắm</Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="cart__discount">
                <h6>Mã giảm giá</h6>
                <form action="#">
                  <input type="text" placeholder="Nhập mã giảm giá" />
                  <button type="submit">Áp dụng</button>
                </form>
              </div>
              <div className="cart__total">
                <h6>Tổng cộng giỏ hàng</h6>
                <ul>
                  <li>
                    Tạm tính <span>$ {getTotalPrice().toFixed(2)}</span>
                  </li>
                  <li>
                    Tổng cộng <span>$ {getTotalPrice().toFixed(2)}</span>
                  </li>
                </ul>
                <Link to="/checkout" className={`primary-btn ${cart.length === 0 ? 'disabled' : ''}`}>
                  Tiến hành thanh toán
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Shopping Cart Section End */}
    </>
  );
};

export default ShoppingCart;
