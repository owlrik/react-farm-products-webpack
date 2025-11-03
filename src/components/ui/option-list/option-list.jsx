import React from "react";

import SafeHtml from "/src/components/utils/safe-html/safe-html";

import { SpecList, SpecTitle, SpecValue } from "./styles";

function OptionList({ list = [], delimeter = ": " }) {
  return list.length > 0 ? (
    <SpecList>
      {list.map((option, index) => (
        <div key={`tab-${index}`}>
          <SpecTitle>
            {option.property}
            {delimeter}
          </SpecTitle>
          <SafeHtml tag={SpecValue} html={option.value}></SafeHtml>
        </div>
      ))}
    </SpecList>
  ) : null;
}

export default OptionList;
