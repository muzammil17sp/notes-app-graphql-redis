import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PostsPage from "@/src/components/partials/posts/Post";

const Page = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen">
        <PostsPage />
      </div>
      <Footer />
    </>
  );
};

export default Page;
