import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
const PublicLayout = () => {
  return (
    <>
      <Header />
      <main className=" min-h-screen">
        <Outlet />
      </main>
    <Footer />
    </>
  );
};

export default PublicLayout;