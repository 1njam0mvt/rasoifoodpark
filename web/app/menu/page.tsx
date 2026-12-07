import { pageMetadata } from "@/lib/seo";
import { Footer, Header, PHONE } from "@/components/Chrome";
import { getInfo, getMenuBook } from "@/lib/api";
import MenuIndex from "./MenuIndex";
import styles from "./menu.module.css";

export const revalidate = 60;
export const generateMetadata = () => pageMetadata("/menu", "Menu & Prices | Rasoi Food Park, Kaliachak", "Search the Rasoi Food Park menu in Kaliachak, Malda. Browse biryani, tandoor starters, curries, momos and more with prices in rupees.");

export default async function FullMenu() {
  const [info, sections] = await Promise.all([getInfo(), getMenuBook()]);
  return (
    <>
      <a className="skip" href="#main">Skip to menu</a>
      <Header />
      <main id="main" className={styles.page}>
        <header className={styles.masthead}>
          <div className={styles.mastCopy}>
            <p>Rasoi Food Park</p>
            <h1>The menu</h1>
          </div>
          <img src="/media/venue.jpg" alt="" className={styles.venue} />
        </header>
        <MenuIndex sections={sections} phone={process.env.RASOI_WHATSAPP_PHONE || PHONE} />
      </main>
      <Footer info={info} />
    </>
  );
}


