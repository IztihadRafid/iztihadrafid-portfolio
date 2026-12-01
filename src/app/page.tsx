import About from "@/components/About";
import Banner from "@/components/Banner";
import Contact from "@/components/Contact";
import ExperiencedTools from "@/components/ExperiencedTools";
import Footer from "@/components/Footer";
import GitHubActivity from "@/components/github/GitHubActivity";
import Projects from "@/components/Projects";
import Service from "@/components/Service";

const HomePage = () => {
  return (
    <div>
      <Banner></Banner>
      <ExperiencedTools></ExperiencedTools>
      <About></About>
      <Service></Service>
      <Projects></Projects>
      <GitHubActivity />
      <Contact></Contact>
      <Footer></Footer>
    </div>
  );
};

export default HomePage;
