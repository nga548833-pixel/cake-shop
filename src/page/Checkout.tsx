import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';

const Checkout: React.FC = () => {
  const { cart, getTotalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();

  const [formData, setFormData] = React.useState({
    firstName: '',
    lastName: '',
    country: '',
    address: '',
    city: '',
    postcode: '',
    phone: '',
    email: ''
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'Tên là bắt buộc';
    if (!formData.lastName.trim()) newErrors.lastName = 'Họ là bắt buộc';
    if (!formData.address.trim()) newErrors.address = 'Địa chỉ là bắt buộc';
    
    const phoneRegex = /^\d{10,11}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Số điện thoại là bắt buộc';
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Số điện thoại phải có 10-11 chữ số';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    if (cart.length === 0) {
      alert("Giỏ hàng của bạn đang trống!");
      return;
    }

    // Capture the data before clearing
    const orderDetails = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      address: formData.address,
      phone: formData.phone
    };

    clearCart();
    navigate('/thank-you', { state: orderDetails });
  };

  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__text">
                <h2>Thanh toán</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__links">
                <Link to="/">Trang chủ</Link>
                <span>Thanh toán</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* Checkout Section Begin */}
      <section className="checkout spad">
        <div className="container">
          <div className="checkout__form">
            <form onSubmit={handlePlaceOrder}>
              <div className="row">
                <div className="col-lg-8 col-md-6">
                  <h6 className="coupon__code">
                    <span className="icon_tag_alt"></span> Bạn có mã giảm giá? <a href="#">Bấm vào đây</a> để nhập mã
                  </h6>
                  <h6 className="checkout__title">Chi tiết thanh toán</h6>
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="checkout__input">
                        <p>
                          Tên<span>*</span>
                        </p>
                        <input 
                          type="text" 
                          name="firstName" 
                          value={formData.firstName} 
                          onChange={handleInputChange} 
                        />
                        {errors.firstName && <span className="text-danger" style={{ color: 'red', fontSize: '13px' }}>{errors.firstName}</span>}
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="checkout__input">
                        <p>
                          Họ<span>*</span>
                        </p>
                        <input 
                          type="text" 
                          name="lastName" 
                          value={formData.lastName} 
                          onChange={handleInputChange} 
                        />
                        {errors.lastName && <span className="text-danger" style={{ color: 'red', fontSize: '13px' }}>{errors.lastName}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="checkout__input">
                    <p>
                      Quốc gia<span>*</span>
                    </p>
                    <input 
                      type="text" 
                      name="country" 
                      value={formData.country} 
                      onChange={handleInputChange} 
                    />
                  </div>
                  <div className="checkout__input">
                    <p>
                      Địa chỉ<span>*</span>
                    </p>
                    <input 
                      type="text" 
                      name="address" 
                      placeholder="Địa chỉ cụ thể" 
                      className="checkout__input__add" 
                      value={formData.address} 
                      onChange={handleInputChange} 
                    />
                    {errors.address && <span className="text-danger" style={{ color: 'red', fontSize: '13px' }}>{errors.address}</span>}
                    <input type="text" placeholder="Căn hộ, phòng, đơn vị... (tùy chọn)" />
                  </div>
                  <div className="checkout__input">
                    <p>
                      Tỉnh / Thành phố<span>*</span>
                    </p>
                    <input 
                      type="text" 
                      name="city" 
                      value={formData.city} 
                      onChange={handleInputChange} 
                    />
                  </div>
                  <div className="checkout__input">
                    <p>
                      Mã bưu điện / ZIP<span>*</span>
                    </p>
                    <input 
                      type="text" 
                      name="postcode" 
                      value={formData.postcode} 
                      onChange={handleInputChange} 
                    />
                  </div>
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="checkout__input">
                        <p>
                          Số điện thoại<span>*</span>
                        </p>
                        <input 
                          type="text" 
                          name="phone" 
                          value={formData.phone} 
                          onChange={handleInputChange} 
                        />
                        {errors.phone && <span className="text-danger" style={{ color: 'red', fontSize: '13px' }}>{errors.phone}</span>}
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="checkout__input">
                        <p>
                          Email<span>*</span>
                        </p>
                        <input 
                          type="email" 
                          name="email" 
                          value={formData.email} 
                          onChange={handleInputChange} 
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6">
                  <div className="checkout__order">
                    <h6 className="order__title">Đơn hàng của bạn</h6>
                    <div className="checkout__order__products">
                      Sản phẩm <span>Thành tiền</span>
                    </div>
                    <ul className="checkout__total__products">
                      {cart.map((item, index) => (
                        <li key={item.id}>
                          <samp>{(index + 1).toString().padStart(2, '0')}.</samp> {item.name} x {item.quantity} 
                          <span>$ {(item.price * item.quantity).toFixed(2)}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="checkout__total__all">
                      <li>
                        Tạm tính <span>$ {getTotalPrice().toFixed(2)}</span>
                      </li>
                      <li>
                        Tổng cộng <span>$ {getTotalPrice().toFixed(2)}</span>
                      </li>
                    </ul>
                    <button type="submit" className="site-btn">
                      ĐẶT HÀNG
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
      {/* Checkout Section End */}
    </>
  );
};

export default Checkout;
