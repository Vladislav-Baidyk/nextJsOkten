import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'UserTitle Layout metadata'
}

type Props = { children: React.ReactNode }

const UserTitleLayout = ({ children }: Props) => {
  return (
    <>
      {children}
    </>
  )
};

export default UserTitleLayout;