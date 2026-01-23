export default function productDetailsLayout({children}:{
    children:React.ReactNode;
}){
    return (
      <>
          {children}
          <p>featured products</p>
      </>
    )
}