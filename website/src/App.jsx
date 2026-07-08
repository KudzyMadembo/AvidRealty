import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import WhyAvid from './pages/WhyAvid';
import InvestmentApproach from './pages/InvestmentApproach';
import TrackRecord from './pages/TrackRecord';
import Team from './pages/Team';
import Portfolio from './pages/Portfolio';
import Careers from './pages/Careers';
import Blog from './pages/Blog';
import BlogPostPage from './pages/BlogPostPage';
import News from './pages/News';
import Research from './pages/Research';
import Contact from './pages/Contact';
import Invest from './pages/Invest';
import ThinkBig from './pages/ThinkBig';
import Report from './pages/Report';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import AdminGate from './admin/AdminGate';
import AdminLayout from './admin/AdminLayout';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import AdminNewsList from './admin/pages/AdminNewsList';
import AdminNewsEdit from './admin/pages/AdminNewsEdit';
import AdminBlogList from './admin/pages/AdminBlogList';
import AdminBlogEdit from './admin/pages/AdminBlogEdit';
import AdminSettings from './admin/pages/AdminSettings';

export default function App() {
  return (
    <Routes>
      <Route path="admin/login" element={<AdminLogin />} />
      <Route path="admin" element={<AdminGate />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="news" element={<AdminNewsList />} />
          <Route path="news/:id" element={<AdminNewsEdit />} />
          <Route path="blogs" element={<AdminBlogList />} />
          <Route path="blogs/:slug" element={<AdminBlogEdit />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Route>

      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="why-avid" element={<WhyAvid />} />
        <Route path="investment-approach" element={<InvestmentApproach />} />
        <Route path="track-record" element={<TrackRecord />} />
        <Route path="team" element={<Team />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="careers" element={<Careers />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route path="news" element={<News />} />
        <Route path="research" element={<Research />} />
        <Route path="contact" element={<Contact />} />
        <Route path="invest" element={<Invest />} />
        <Route path="think-big" element={<ThinkBig />} />
        <Route path="report" element={<Report />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
      </Route>
    </Routes>
  );
}
