import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DataraHome from '../pages/DataraHome';
import DataraAbout from '../pages/DataraAbout';
import DataraEvents from '../pages/DataraEvents';
import DepartmentDay from '../pages/DepartmentDay';
import WomenInExcellence from '../pages/WomenInExcellence';
import ProShow from '../pages/ProShow';
import TechnicalPreEvents from '../pages/TechnicalPreEvents';
import DataraSchedule from '../pages/DataraSchedule';
import DataraTeam from '../pages/DataraTeam';
import DataraRegistration from '../pages/DataraRegistration';
import DataraAnnouncements from '../pages/DataraAnnouncements';
import DataraPartners from '../pages/DataraPartners';
import DataraGallery from '../pages/DataraGallery';
import DataraContact from '../pages/DataraContact';
import DataraNotFound from '../pages/DataraNotFound';
import DataraAdminLogin from '../admin/pages/DataraAdminLogin';
import DataraAdminWorkspace from '../admin/DataraAdminWorkspace';

export default function DataraRoutes() {
  return (
    <Routes>
      <Route index element={<DataraHome />} />
      <Route path="about" element={<DataraAbout />} />
      <Route path="events" element={<DataraEvents />} />
      <Route path="events/department-day" element={<DepartmentDay />} />
      <Route path="events/women-in-excellence" element={<WomenInExcellence />} />
      <Route path="events/proshow" element={<ProShow />} />
      <Route path="events/pre-events" element={<TechnicalPreEvents />} />
      <Route path="schedule" element={<DataraSchedule />} />
      <Route path="team" element={<DataraTeam />} />
      <Route path="registration" element={<DataraRegistration />} />
      <Route path="announcements" element={<DataraAnnouncements />} />
      <Route path="partners" element={<DataraPartners />} />
      <Route path="gallery" element={<DataraGallery />} />
      <Route path="contact" element={<DataraContact />} />
      <Route path="admin/login" element={<DataraAdminLogin />} />
      <Route path="admin/*" element={<DataraAdminWorkspace />} />
      <Route path="*" element={<DataraNotFound />} />
    </Routes>
  );
}
