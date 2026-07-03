import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface CheckoutState {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
}

const ThankYou: React.FC = () => {
  const location = useLocation();
  const state = location.state as CheckoutState;

  if (!state) {
    return (
      <div className="container spad text-center">
        <h3>Không tìm thấy thông tin đơn hàng.</h3>
        <Link to="/" className="primary-btn mt-4">Về trang chủ</Link>
      </div>
    );
  }

  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="breadcrumb__text">
                <h2>Đặt hàng thành công</h2>
                <div className="breadcrumb__links">
                  <Link to="/">Trang chủ</Link>
                  <span>Cảm ơn</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      <section className="thank-you spad">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="thank-you__icon mb-4">
                <i className="fa fa-check-circle" style={{ fontSize: '80px', color: '#f08632' }}></i>
              </div>
              <div className="section-title">
                <h2>Cảm ơn bạn!</h2>
              </div>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#111' }}>
                Cảm ơn <strong>{state.firstName} {state.lastName}</strong> đã đặt hàng. 
                Đơn hàng của bạn đã được ghi nhận và gửi về địa chỉ <strong>{state.address}</strong> trong thời gian sớm nhất. 
                Chúng tôi sẽ liên lạc thông qua số điện thoại <strong>{state.phone}</strong> để giao hàng. 
                Vui lòng chú ý điện thoại. Cảm ơn!
              </p>
              <Link to="/shop" className="primary-btn mt-5">
                Tiếp tục mua sắm
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ThankYou;
