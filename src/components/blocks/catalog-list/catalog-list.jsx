import React, { forwardRef } from "react";
import { Mousewheel, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";

import ProductCard from "/src/components/ui/product-card/product-card";

import { StyledSwiper, StyledSwiperSlide } from "./styles";

const CatalogList = forwardRef(({ products, onSwiperInit }, ref) => {
  return products?.length ? (
    <StyledSwiper
      slidesPerView={"auto"}
      spaceBetween={12}
      direction={"vertical"}
      mousewheel={true}
      scrollbar={{
        hide: true,
        draggable: true,
      }}
      modules={[Mousewheel, Scrollbar]}
      className="catalog-swiper"
      onSwiper={onSwiperInit}
    >
      {products.map((product) => (
        <StyledSwiperSlide key={`product-${product.id}`}>
          <ProductCard {...product} />
        </StyledSwiperSlide>
      ))}
    </StyledSwiper>
  ) : null;
});

export default CatalogList;
