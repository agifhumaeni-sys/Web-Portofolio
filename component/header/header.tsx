import React from "react";
import { uiStyles } from "@/lib/style";

const Header = () => {
  return (
    <div className="flex flex-col gap-2 mb-8 justify-center items-center text-center">
      <h2 className={`${uiStyles.titlePrimary}`}>Layanan Kami</h2>
      <p className={`${uiStyles.paragraphPrimary} max-w-2xl`}>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Qui recusandae
        quaerat libero alias quia.
      </p>
    </div>
  );
};

export default Header;
