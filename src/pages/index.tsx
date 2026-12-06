import {
  Courses,
  Footer,
  Header,
  HowWeDo,
  Layout,
  Navbar,
  SelectiveProcess,
  StudentProfile,
  Support,
  WhatWeTeach,
} from '../components';
import { Modalities } from '../components/Modalities';
import {
  cousesMock,
  howWeDoMock,
  scheduleMock,
  studentProfileSection,
  whatWeTeachMock,
} from '../mocks';

const Home = () => {
  return (
    <Layout>
      {/* BannerApproved e ApprovedSection removidos — processo seletivo anterior encerrado */}
      {/* <BannerApproved /> */}
      <Navbar />
      <Header />
      {/* <ApprovedSection /> */}
      <WhatWeTeach {...whatWeTeachMock} />
      <Courses {...cousesMock} />
      <Modalities />
      <HowWeDo {...howWeDoMock} />
      <StudentProfile {...studentProfileSection} />
      <SelectiveProcess {...scheduleMock} />
      <Support />
      <Footer />
    </Layout>
  );
};

export default Home;
