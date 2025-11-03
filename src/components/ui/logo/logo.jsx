import React from "react";
import { useLocation } from "react-router-dom";

import { AppRoute } from "/src/components/utils/const";
import LogoImage from "/src/assets/logo.cmp.svg";

import { StyledLogo, StyledLogoMainPage, Text } from "./styles";

function Logo() {
  const { pathname } = useLocation();

  return pathname === AppRoute.MAIN ? (
    <StyledLogoMainPage>
      <LogoImage />
      <Text>Фермерские продукты</Text>
    </StyledLogoMainPage>
  ) : (
    <StyledLogo to="/">
      <LogoImage />
      <Text>Фермерские продукты</Text>
    </StyledLogo>
  );
}

export default Logo;
