import React, { FC } from 'react'
type Props ={
    params : {id:string};
}
const page:FC<Props> = async ({params}) => {
    const {id} = await params;
    return (
    <div>
      posts id {id}
    </div>
  )
}

export default page
