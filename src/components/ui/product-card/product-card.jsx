import React from "react";

import SafeHtml from "/src/components/utils/safe-html/safe-html";
import { TitleSize } from "/src/components/ui/title/title";
import Tabs from "/src/components/ui/tabs/tabs";
import OptionList from "/src/components/ui/option-list/option-list";

import {
  StyledProductCard,
  ImageWrap,
  Image,
  Info,
  StyledTitle,
  PriceWrap,
  StyledPrice,
} from "./styles";

function ProductCard({
  name,
  price,
  weight,
  image,
  description,
  specifications,
  structure,
}) {
  const tabs = [
    {
      title: "Описание",
      content: <SafeHtml html={description} />,
    },
    {
      title: "Характеристики",
      content: <OptionList list={specifications} />,
    },
    {
      title: "Свойства",
      content: <OptionList list={structure} />,
    },
  ];

  return (
    <StyledProductCard>
      <ImageWrap>
        <Image src={image} alt={name} />
      </ImageWrap>

      <Info>
        <StyledTitle as="h2" size={TitleSize.SMALL}>
          {name}
        </StyledTitle>

        <Tabs tabs={tabs} maxContentHeight="105px" />

        <PriceWrap>
          <StyledPrice>
            {price} руб. / {weight} гр.
          </StyledPrice>
        </PriceWrap>
      </Info>
    </StyledProductCard>
  );
}

export default ProductCard;
