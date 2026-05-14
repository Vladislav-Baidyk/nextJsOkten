import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Menu Layout metadata'
}

type Props = { children: React.ReactNode }

const MenuLayout = ({ children }: Props) => {
  return (
    <>
      {children}
    </>
  )
};

export default MenuLayout;