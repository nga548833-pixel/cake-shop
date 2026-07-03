import React from 'react';
import { Link } from 'react-router-dom';

const BlogDetails: React.FC = () => {
  return (
    <>
      {/* Blog Hero Begin */}
      <div className="blog-hero set-bg" data-setbg="/img/blog/details/blog-hero.jpg">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-7">
              <div className="blog__hero__text">
                <div className="label">Công thức</div>
                <h2>Nấu món ăn phong cách Cajun</h2>
                <ul>
                  <li>
                    Bởi <span>James Myers</span>
                  </li>
                  <li>13 Th11 2020</li>
                  <li>112 Lượt xem</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Blog Hero End */}

      {/* Blog Details Section Begin */}
      <section className="blog-details spad">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-8">
              <div className="blog__details__content">
                <div className="blog__details__share">
                  <a href="#" className="facebook">
                    <i className="fa fa-facebook"></i>
                  </a>
                  <a href="#" className="twitter">
                    <i className="fa fa-twitter"></i>
                  </a>
                  <a href="#" className="youtube">
                    <i className="fa fa-youtube-play"></i>
                  </a>
                  <a href="#" className="instagram">
                    <i className="fa fa-instagram"></i>
                  </a>
                </div>
                <div className="blog__details__text">
                  <p>
                    Các đầu đốt bằng đồng đúc và thép không gỉ đúc có các gờ nhỏ nhất — cho đến nay. 
                    Điều này sẽ có nghĩa là dòng khí ít hỗn loạn hơn, ít vật chất hạt bị mắc kẹt hơn trong đầu đốt 
                    và vỉ nướng cháy sạch hơn. So sánh sau đây cho thấy cách các cổng được hình thành.
                  </p>
                  <p>
                    Tại sao việc hình thành cổng lại quan trọng? Có một vài lý do. Nếu lỗ được đục vào một tấm kim loại, 
                    nó sẽ để lại một vấu lớn bên trong đầu đốt gây ra nhiều hỗn loạn hơn trong khi cháy.
                  </p>
                </div>
                <div className="blog__details__recipe">
                  <div className="blog__details__recipe__item">
                    <h6>
                      <img src="/img/blog/details/user.png" alt="" /> KHẨU PHẦN
                    </h6>
                    <span>2 người chính, 4 người phụ</span>
                  </div>
                  <div className="blog__details__recipe__item">
                    <h6>
                      <img src="/img/blog/details/clock.png" alt="" /> CHUẨN BỊ
                    </h6>
                    <span>15 phút</span>
                  </div>
                  <div className="blog__details__recipe__item">
                    <h6>
                      <img src="/img/blog/details/clock.png" alt="" /> CHẾ BIẾN
                    </h6>
                    <span>15 phút</span>
                  </div>
                </div>
                <div className="blog__details__recipe__details">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="blog__details__ingredients">
                        <h6>Nguyên liệu</h6>
                        <ul>
                          <li>
                            <span>.</span> 1 cốc (240 ml) sữa nguyên kem
                          </li>
                          <li>
                            <span>.</span> 1 cốc (240 ml) nước, thêm nếu cần
                          </li>
                          <li>
                            <span>.</span> 1 muỗng cà phê muối biển mịn
                          </li>
                          <li>
                            <span>.</span> 2 muỗng canh dầu ô liu
                          </li>
                          <li>
                            <span>.</span> 3/4 cup (120 g) fine polenta
                          </li>
                          <li>
                            <span>.</span> 3 cups sunflower oil, plus more as needed
                          </li>
                          <li>
                            <span>.</span> 7 ounces (200 g) peeled parsnips,
                          </li>
                          <li>
                            <span>.</span> 1 pinch fine sea salt, plus more to taste
                          </li>
                          <li>
                            <span>.</span> 2 tablespoons (30 g) unsalted butter
                          </li>
                          <li>
                            <span>.</span> 1/2 tablespoon maple syrup
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="blog__details__ingredients__pic">
                        <img src="/img/blog/details/blog-details.jpg" alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blog__details__direction">
                  <h6>Directions</h6>
                  <ul>
                    <li>
                      <span>01.</span> Combine all of the ingredients, kneading to form a smooth dough.
                    </li>
                    <li>
                      <span>02.</span> Allow the dough to rise, in a lightly greased, covered bowl, until it’s doubled in
                      size,
                    </li>
                    <li>
                      <span>03.</span> about 90 minutes.
                    </li>
                    <li>
                      <span>04.</span> Gently divide the dough in half; it’ll deflate somewhat. Gently shape the dough
                      into two oval loaves; or, for longer loaves, two 10″ to 11″ logs.
                    </li>
                    <li>
                      <span>05.</span> Place the loaves on a lightly greased or parchment-lined baking sheet. Cover and let
                    </li>
                    <li>
                      <span>06.</span> rise until very puffy, about 1 hour. Towards the end of the rising time, preheat the
                      oven
                    </li>
                    <li>
                      <span>07.</span> to 425°F.
                    </li>
                    <li>
                      <span>08.</span> Spray the loaves with lukewarm water. Make two fairly deep diagonal slashes in each;
                      a serrated bread knife, wielded firmly,
                    </li>
                  </ul>
                </div>
                <div className="blog__details__print">
                  <a href="#" className="primary-btn">
                    <i className="fa fa-print"></i> Print recipe
                  </a>
                </div>
                <div className="blog__details__text">
                  <p>
                    Molded ports in cast burners seem like they would be a good idea, but there is considerable difficulty
                    in making them uniform. Thus, it is quicker and less expensive to drill.
                  </p>
                  <p>
                    Fire Magic grill burner has drilled orifices Notice (from the photo on our site) the lack of extensive
                    burring, allowing for a smooth flow of gas. Cast stainless leaves few, if any, burrs when drilled.
                    This burner has a lifetime warranty, including against rust and burn-through.
                  </p>
                </div>
                <div className="blog__details__tags">
                  <span>Tag</span>
                  <a href="#">Food</a>
                  <a href="#">Material</a>
                  <a href="#">Cakes</a>
                  <a href="#">Baking</a>
                </div>
                <div className="blog__details__btns">
                  <div className="row">
                    <div className="col-lg-6 col-md-6 col-sm-6">
                      <div className="blog__details__btns__item">
                        <Link to="/blog">
                          <span className="arrow_carrot-left"></span> Previous posts
                        </Link>
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6">
                      <div className="blog__details__btns__item blog__details__btns__item--next">
                        <Link to="/blog">
                          Next posts <span className="arrow_carrot-right"></span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blog__details__author">
                  <div className="blog__details__author__pic">
                    <img src="/img/blog/details/blog-author.jpg" alt="" />
                  </div>
                  <div className="blog__details__author__text">
                    <h6>Mitchell Holland</h6>
                    <div className="blog__details__author__social">
                      <a href="#">
                        <i className="fa fa-facebook"></i>
                      </a>
                      <a href="#">
                        <i className="fa fa-twitter"></i>
                      </a>
                      <a href="#">
                        <i className="fa fa-instagram"></i>
                      </a>
                      <a href="#">
                        <i className="fa fa-youtube-play"></i>
                      </a>
                    </div>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                      et dolore magna aliqua.
                    </p>
                  </div>
                </div>
                <div className="blog__details__comment">
                  <h5>03 Comment</h5>
                  <a href="#" className="primary-btn">
                    Leave a comment
                  </a>
                  <div className="blog__details__comment__item">
                    <div className="blog__details__comment__item__pic">
                      <img src="/img/blog/details/comment-1.jpg" alt="" />
                    </div>
                    <div className="blog__details__comment__item__text">
                      <h6>Dylan Stewart</h6>
                      <span>26 Feb 2020</span>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua vel facilisis.
                      </p>
                      <div className="blog__details__comment__btns">
                        <a href="#">Reply</a>
                        <a href="#">Like</a>
                      </div>
                    </div>
                  </div>
                  <div className="blog__details__comment__item blog__details__comment__item--reply">
                    <div className="blog__details__comment__item__pic">
                      <img src="/img/blog/details/comment-2.jpg" alt="" />
                    </div>
                    <div className="blog__details__comment__item__text">
                      <h6>Derrick Patrick</h6>
                      <span>26 Feb 2020</span>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua vel facilisis.
                      </p>
                      <div className="blog__details__comment__btns">
                        <a href="#">Reply</a>
                        <a href="#">Like</a>
                      </div>
                    </div>
                  </div>
                  <div className="blog__details__comment__item">
                    <div className="blog__details__comment__item__pic">
                      <img src="/img/blog/details/comment-3.jpg" alt="" />
                    </div>
                    <div className="blog__details__comment__item__text">
                      <h6>Michael Luna</h6>
                      <span>26 Feb 2020</span>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua vel facilisis.
                      </p>
                      <div className="blog__details__comment__btns">
                        <a href="#">Reply</a>
                        <a href="#">Like</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Blog Details Section End */}
    </>
  );
};

export default BlogDetails;
