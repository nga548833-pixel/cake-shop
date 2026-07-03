import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';

const Header: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const totalItems = useCartStore((state) => state.getTotalItems());
  const totalPrice = useCartStore((state) => state.getTotalPrice());

  return (
    <>
      {/* Offcanvas Menu Begin */}
      <div className="offcanvas-menu-overlay"></div>
      <div className="offcanvas-menu-wrapper">
        <div className="offcanvas__cart">
          <div className="offcanvas__cart__links">
            <a href="#" className="search-switch">
              <img src="/img/icon/search.png" alt="" />
            </a>
            <a href="#">
              <img src="/img/icon/heart.png" alt="" />
            </a>
          </div>
          <div className="offcanvas__cart__item">
            <Link to="/shopping-cart">
              <img src="/img/icon/cart.png" alt="" /> <span>{totalItems}</span>
            </Link>
            <div className="cart__price">
              Giỏ hàng: <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <div className="offcanvas__logo">
          <Link to="/">
            <img src="/img/logo.png" alt="" />
          </Link>
        </div>
        <div id="mobile-menu-wrap"></div>
        <div className="offcanvas__option">
          <ul>
            <li>
              VND <span className="arrow_carrot-down"></span>
              <ul>
                <li>USD</li>
                <li>VND</li>
              </ul>
            </li>
            <li>
              VIE <span className="arrow_carrot-down"></span>
              <ul>
                <li>ENG</li>
                <li>VIE</li>
              </ul>
            </li>
            <li>
              <a href="#">Đăng nhập</a> <span className="arrow_carrot-down"></span>
            </li>
          </ul>
        </div>
      </div>
      {/* Offcanvas Menu End */}

      {/* Header Section Begin */}
      <header className="header">
        <div className="header__top">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="header__top__inner">
                  <div className="header__top__left">
                    <ul>
                      <li>
                        VND <span className="arrow_carrot-down"></span>
                        <ul>
                          <li>USD</li>
                          <li>VND</li>
                        </ul>
                      </li>
                      <li>
                        VIE <span className="arrow_carrot-down"></span>
                        <ul>
                          <li>ENG</li>
                          <li>VIE</li>
                        </ul>
                      </li>
                      <li>
                        <a href="#">Đăng nhập</a> <span className="arrow_carrot-down"></span>
                      </li>
                    </ul>
                  </div>
                  <div className="header__logo">
                    <Link to="/">
                      <img src="/img/logo.png" alt="" />
                    </Link>
                  </div>
                  <div className="header__top__right">
                    <div className="header__top__right__links">
                      <a href="#" className="search-switch">
                        <img src="/img/icon/search.png" alt="" />
                      </a>
                      <a href="#">
                        <img src="/img/icon/heart.png" alt="" />
                      </a>
                    </div>
                    <div className="header__top__right__cart">
                      <Link to="/shopping-cart">
                        <img src="/img/icon/cart.png" alt="" /> <span>{totalItems}</span>
                      </Link>
                      <div className="cart__price">
                        Giỏ hàng: <span>${totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="canvas__open">
              <i className="fa fa-bars"></i>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <nav className="header__menu mobile-menu">
                <ul>
                  <li className={pathname === '/' ? 'active' : ''}>
                    <Link to="/">Trang chủ</Link>
                  </li>
                  <li className={pathname === '/about' ? 'active' : ''}>
                    <Link to="/about">Giới thiệu</Link>
                  </li>
                  <li className={pathname === '/shop' ? 'active' : ''}>
                    <Link to="/shop">Cửa hàng</Link>
                  </li>
                  <li className={pathname === '/blog' ? 'active' : ''}>
                    <Link to="/blog">Tin tức</Link>
                  </li>
                  <li className={pathname === '/contact' ? 'active' : ''}>
                    <Link to="/contact">Liên hệ</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </header>
      {/* Header Section End */}
    </>
  );
};

export default Header;