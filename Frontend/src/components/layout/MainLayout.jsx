import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

import { useAuthStore } from '../../store/UseAuthStore';

const MainLayout = ({ children }) => {
  const user = useAuthStore((state) => state.user);
  const rol = user?.rol; // mismo nombre que usamos en el Header

  return (
    <>
      <Header />
      <main>{children}</main>
      {rol !== 'admin' && <Footer />}
    </>
  );
};

export default MainLayout;