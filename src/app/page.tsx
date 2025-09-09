import Image from "next/image";
import styles from "./page.module.css";
import Footer from "./component/Footer";
import Landing from "./component/Landing";

export default function Home() {
  return (
    <>
      <Landing />
      <Footer />
    </>
  );
}
