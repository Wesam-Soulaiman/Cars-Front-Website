import Banner from "@/components/Banners/Banner";
import AvailableCars from "@/components/Banners/AvailableCars";
import HomeCars from "@/components/Home/HomeCars";
import { Title } from "@/components/Home/Header/Title";
import HomeShowrooms from "@/components/Home/HomeShowrooms";
import TitleWithIcon from "@/components/Home/Header/TitleWithIcon";
import BodyType from "@/components/Home/BodyType";
import Brand from "@/components/Home/Brand/Brand";
import { WhyChoose } from "@/components/Home/WhyChoose";
import { OurFeatures } from "@/components/Home/OurFeatures";
import { OurServices } from "@/components/Home/OurServices";
import Loader from "@/components/Loader";
import { useGetHomePage } from "@/apis/homePage";

const Home = () => {
  const { data, isLoading, isError } = useGetHomePage();
  const info = data?.data.data;

  if (isLoading) return <Loader />;
  if (isError) return <p>Failed to load car details.</p>;
  return (
    <div className="mx-auto px-4 min-sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row-reverse gap-4">
        <div className="lg:w-3/4 w-full">
          <Banner banners={info.banner} />
        </div>
        <div className="lg:w-1/4 w-full">
          <AvailableCars carsAvailable={info.productCountAvailable} />
        </div>
      </div>
      <Title title="section_titles.explore" />
      <TitleWithIcon text="section_titles.body" />
      <BodyType />
      <TitleWithIcon text="section_titles.brand" />
      <Brand brands={info.brandsWithModels} />
      <Title title="section_titles.our_services" />
      <OurServices />
      <Title title="section_titles.top_cars" />
      <HomeCars cars={info.productSpecial} />
      <Title title="section_titles.top_showroom" />
      <HomeShowrooms showrooms={info.storeSpecial} />
      <Title title="section_titles.why_choose" />
      <WhyChoose />
      <OurFeatures />
    </div>
  );
};

export default Home;
