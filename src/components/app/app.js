import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import features from "/src/mocks/features";
import products from "/src/mocks/products";
import ScrollTop from "/src/components/ui/scroll-top/scroll-top";
import { AppRoute } from "/src/components/utils/const";
import PageWrapper from "/src/components/layout/page-wrapper/page-wrapper";
import MainPage from "/src/components/pages/main-page/main-page";
import BuyPage from "/src/components/pages/buy-page/buy-page";

import { GlobalStyle } from "./styles";

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Router>
        <ScrollTop />
        <Routes>
          <Route path={AppRoute.MAIN} element={<PageWrapper />}>
            <Route index element={<MainPage features={features} />} />
            <Route
              path={AppRoute.BUY}
              element={<BuyPage products={products} />}
            />
          </Route>
        </Routes>
      </Router>
    </>
  );
}
