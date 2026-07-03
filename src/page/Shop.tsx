import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCartStore } from '../store/useCartStore';

const Shop: React.FC = () => {
  const addToCart = useCartStore((state) => state.addToCart);
  const navigate = useNavigate();

  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__text">
                <h2>Cửa hàng</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__links">
                <Link to="/">Trang chủ</Link>
                <span>Cửa hàng</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* Shop Section Begin */}
      <section className="shop spad">
        <div className="container">
          <div className="shop__option">
            <div className="row">
              <div className="col-lg-7 col-md-7">
                <div className="shop__option__search">
                  <form action="#">
                    <select>
                      <option value="">Danh mục</option>
                      <option value="">Bánh Nhung Đỏ</option>
                      <option value="">Bánh Cupcake</option>
                      <option value="">Bánh Quy</option>
                    </select>
                    <input type="text" placeholder="Tìm kiếm" />
                    <button type="submit">
                      <i className="fa fa-search"></i>
                    </button>
                  </form>
                </div>
              </div>
              <div className="col-lg-5 col-md-5">
                <div className="shop__option__right">
                  <select>
                    <option value="">Sắp xếp mặc định</option>
                    <option value="">Từ A đến Z</option>
                    <option value="">Từ 1 - 8</option>
                    <option value="">Theo tên</option>
                  </select>
                  <a href="#">
                    <i className="fa fa-list"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-reorder"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            {products.map((product) => (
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
          <div className="shop__last__option">
            <div className="row">
              <div className="col-lg-6 col-md-6 col-sm-6">
                <div className="shop__pagination">
                  <a href="#">1</a>
                  <a href="#">2</a>
                  <a href="#">3</a>
                  <a href="#">
                    <span className="arrow_carrot-right"></span>
                  </a>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 col-sm-6">
                <div className="shop__last__text">
                  <p>Hiển thị 1-9 trên 12 kết quả</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Shop Section End */}
    </>
  );
};

export default Shop;
