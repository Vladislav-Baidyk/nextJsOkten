import React from 'react';
import { FC } from 'react';
type Props = {
    params : {id:string};
}
const page:FC<Props> =  async ({params}) => {
    const {id} = await params;
  return (
    <div>
      comment number {id}
    </div>
  )
}

export default page
