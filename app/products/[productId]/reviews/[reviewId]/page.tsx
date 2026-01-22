import {notFound} from "next/dist/client/components/not-found";

export default async function ProductReview({params}:{
    params:Promise<{productId:string; reviewId:string}>
}){
    const {productId, reviewId} = await params;
    if(parseInt(reviewId)>1000){
        notFound()
    }
    return(
        <div>
            review {reviewId} for product {productId}
        </div>
    )
}

