import React from 'react';

const Contact: React.FC = () => {
  return (
    <>
      {/* Contact Section Begin */}
      <section className="contact spad">
        <div className="container">
          <div className="map">
            <div className="container">
              <div className="row d-flex justify-content-center">
                <div className="col-lg-4 col-md-7 hidden">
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
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={true}
                aria-hidden="false"
                tabIndex={0}
                title="Google Map"
              ></iframe>
            </div>
          </div>
          <div className="contact__address">
            <div className="row">
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="contact__address__item">
                  <h6>CAO ĐẲNG LÝ THÁI TỔ</h6>
                  <ul>
                    <li>
                      <span className="icon_pin_alt"></span>
                      <p>3XX7+5CV, Nút giao cầu vượt, Đại Đình, Từ Sơn, Bắc Ninh, Việt Nam</p>
                    </li>
                    <li>
                      <span className="icon_headphones"></span>
                      <p>02223755755</p>
                    </li>
                    <li>
                      <span className="icon_mail_alt"></span>
                      <p>http://www.lic.edu.vn/</p>
                    </li>
                  </ul>
                </div>
              </div>
              {/* ... other addresses ... */}
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4">
              <div className="contact__text">
                <h3>Liên hệ với chúng tôi</h3>
                <ul>
                  <li>Đội ngũ tư vấn sẵn sàng hỗ trợ:</li>
                  <li>Thứ 2 - Thứ 6: 05:00 am đến 09:00 pm</li>
                  <li>Thứ 7 - Chủ Nhật: 06:00 am đến 09:00 pm</li>
                </ul>
                <img src="/img/cake-piece.png" alt="" />
              </div>
            </div>
            <div className="col-lg-8">
              <div className="contact__form">
                <form action="#">
                  <div className="row">
                    <div className="col-lg-6">
                      <input type="text" placeholder="Họ và tên" />
                    </div>
                    <div className="col-lg-6">
                      <input type="text" placeholder="Email" />
                    </div>
                    <div className="col-lg-12">
                      <textarea placeholder="Tin nhắn của bạn"></textarea>
                      <button type="submit" className="site-btn">
                        Gửi ngay
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Section End */}
    </>
  );
};

export default Contact;
