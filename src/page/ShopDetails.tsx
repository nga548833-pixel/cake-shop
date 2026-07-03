import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCartStore } from '../store/useCartStore';

const ShopDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));
  const addToCart = useCartStore((state) => state.addToCart);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  if (!product) {
    return (
      <div className="container spad">
        <div className="row">
          <div className="col-lg-12 text-center">
            <h3>Không tìm thấy sản phẩm</h3>
            <Link to="/shop" className="primary-btn mt-4">Quay lại cửa hàng</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate('/shopping-cart');
  };

  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__text">
                <h2>Chi tiết sản phẩm</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__links">
                <Link to="/">Trang chủ</Link>
                <Link to="/shop">Cửa hàng</Link>
                <span>{product.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* Shop Details Section Begin */}
      <section className="product-details spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="product__details__img">
                <div className="product__details__big__img">
                  <img className="big_img" src={product.image} alt="" />
                </div>
                <div className="product__details__thumb">
                  <div className="pt__item active">
                    <img
                      data-imgbigurl={product.image}
                      src={product.image}
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="product__details__text">
                <div className="product__label">{product.category}</div>
                <h4>{product.name}</h4>
                <h5>${product.price.toFixed(2)}</h5>
                <p>{product.description}</p>
                <ul>
                  <li>
                    Mã sản phẩm: <span>{product.id}</span>
                  </li>
                  <li>
                    Danh mục: <span>{product.category}</span>
                  </li>
                  <li>
                    Từ khóa: <span>Bánh ngọt, handmade</span>
                  </li>
                </ul>
                <div className="product__details__option">
                  <div className="quantity">
                    <div className="pro-qty">
                      <input 
                        type="text" 
                        value={quantity} 
                        onChange={(e) => setQuantity(Number(e.target.value) || 1)} 
                      />
                    </div>
                  </div>
                  <button onClick={handleAddToCart} className="primary-btn" style={{ border: 'none' }}>
                    Thêm vào giỏ hàng
                  </button>
                  <Link to="/wishlist" className="heart__btn">
                    <span className="icon_heart_alt"></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="product__details__tab">
            <div className="col-lg-12">
              <ul className="nav nav-tabs" role="tablist">
                <li className="nav-item">
                  <a className="nav-link active" data-toggle="tab" href="#tabs-1" role="tab">
                    Mô tả
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" data-toggle="tab" href="#tabs-2" role="tab">
                    Thông tin bổ sung
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" data-toggle="tab" href="#tabs-3" role="tab">
                    Đánh giá(1)
                  </a>
                </li>
              </ul>
              <div className="tab-content">
                <div className="tab-pane active" id="tabs-1" role="tabpanel">
                  <div className="row d-flex justify-content-center">
                    <div className="col-lg-8">
                      <p>
                        Chiếc bánh dâu tây thơm ngon này là một món ăn đặc biệt chứa đầy những miếng dâu tây ngọt ngào và hấp dẫn. 
                        Được làm từ những nguyên liệu tươi ngon nhất, chỉ một miếng sẽ mang lại cho bạn cảm giác như đang ở mùa hè. 
                        Mỗi món quà được đựng trong một hộp quà trang nhã và đi kèm với một tấm thiệp chúc mừng do bạn lựa chọn 
                        mà bạn có thể cá nhân hóa trực tuyến!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Shop Details Section End */}

      {/* Related Products Section Begin */}
      <section className="related-products spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="section-title">
                <h2>Sản phẩm liên quan</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="related__products__slider owl-carousel">
              {[1, 2, 3, 4, 5, 6].map((id) => (
                <div className="col-lg-3" key={id}>
                  <div className="product__item">
                    <div className="product__item__pic set-bg" data-setbg={`/img/shop/product-${id}.jpg`}>
                      <div className="product__label">
                        <span>Cupcake</span>
                      </div>
                    </div>
                    <div className="product__item__text">
                      <h6>
                        <Link to={`/shop-details/${id}`}>Sản phẩm {id}</Link>
                      </h6>
                      <div className="product__item__price">$32.00</div>
                      <div className="cart_add">
                        <Link to="/shopping-cart">Thêm vào giỏ hàng</Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Related Products Section End */}
    </>
  );
};

export default ShopDetails;
