import Footer from "../../shared/components/Footer";
import Header from "../../shared/components/Header";

export type BasePageLayoutType = {
    children: React.ReactNode;
};

const BasePageLayout = ({ children }: BasePageLayoutType) =>{
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
};


export default BasePageLayout;