export default async function productDetails({params,}:{
    params: Promise<{productId:string
    }>
}){
    const productId=(await params).productId
    console.log(typeof  productId)
    return <div>
        details about product {productId}
    </div>
}