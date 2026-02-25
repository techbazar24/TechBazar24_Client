import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './Components/Home/Home';
import Root from './Components/Root/Root';
import About from './Components/About/About';
import BannerService from './Components/Services/BannerService';
import Services from './Components/Services/Services';
import Expertise from './Components/Expertise/Expertise';
import CustomSoftware from './Components/ServiceRoutes/CustomSoftware';
import MobileApp from './Components/ServiceRoutes/MobileApp';
import UI from './Components/ServiceRoutes/UI';
import QA from './Components/ServiceRoutes/QA';
import ContactUs from './Components/Contact Us/ContactUs';
import SayHelloLocations from './Components/Contact Us/SayHelloLocations';
import EstimateProject from './Components/Contact Us/EstimateProject';
import RequestSchedule from './Components/Contact Us/RequestSchedule';
import Machine from './Components/ServiceRoutes/Machine';
import Digital from './Components/ServiceRoutes/Digital';
import Creative from './Components/ServiceRoutes/Creative';
import Products from './Components/Products/Products';
import LogIn from './Components/LogIn/LogIn';
import Register from './Components/LogIn/Register';
import AuthProviders from './Components/Providers/AuthProviders';
import ExpertieseComponent from './Components/Expertise/ExpertieseComponent';
import Settings from './Components/Settings/Settings';
import Estimates from './Components/Admin/Estimates/Estimates';
import Requests from './Components/Admin/Requests/Requests';
import AllManagement from './Components/Admin/AllManagement/AllManagement';
import It from './Components/ServiceRoutes/It';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: "/",
        element: <Home></Home>
      },
      {
        path: "/about",
        element: <About></About>
      },
      {
        path: "/service",
        element: <Services></Services>
      },
      {
        path: "/services/custom-software",
        element: <CustomSoftware></CustomSoftware>
      },
      {
        path: "/services/mobile-app",
        element: <MobileApp></MobileApp>
      },
      {
        path: "/services/ui-ux",
        element: <UI></UI>
      },
      {
        path: "/services/qa-testing",
        element: <QA></QA>
      },
      {
        path: "/services/ai-ml",
        element: <Machine></Machine>
      },
      {
        path: "/services/digital",
        element: <Digital></Digital>
      },
      {
        path: "/services/it",
        element: <It></It>
      },
      {
        path: "/services/creative-design",
        element: <Creative></Creative>
      },
      {
        path: "/expertise",
        element: <Expertise></Expertise>,
        
      },
      {
        path: "/application-development",
        element: <ExpertieseComponent></ExpertieseComponent>,
        
      },
      {
        path: "/digital-transformation",
        element: <ExpertieseComponent></ExpertieseComponent>,
        
      },
      {
        path: "/business-analysis",
        element: <ExpertieseComponent></ExpertieseComponent>,
        
      },
      {
        path: "/digital-product-design",
        element: <ExpertieseComponent></ExpertieseComponent>,
        
      },
      {
        path: "/data-management",
        element: <ExpertieseComponent></ExpertieseComponent>,
        
      },
      {
        path: "/iot",
        element: <ExpertieseComponent></ExpertieseComponent>,
        
      },
      {
        path: "/devops",
        element: <ExpertieseComponent></ExpertieseComponent>,
        
      },
      {
        path: "/it-support",
        element: <ExpertieseComponent></ExpertieseComponent>,
        
      },
      {
        path: "/products",
        element: <Products></Products>
      },
      {
        path:"/manages",
        element:<AllManagement></AllManagement>
      },
      {
        path:"/estimates",
        element: <Estimates></Estimates>
      },
      {
        path:"/requests",
        element: <Requests></Requests>
      },
      {
        path: "/login-techbazar-rifat",
        element: <LogIn></LogIn>
      },
      {
        path: "/register-techbazar-rifat",
        element: <Register></Register>
      },
      {
        path: "/expertise",
        element: <Expertise></Expertise>
      },
      {
        path:"/settings",
        element: <Settings></Settings>
      },
      {
        path: "/contact_us",
        element: <ContactUs></ContactUs>,
        children: [
          {
            path: "sayhello",
            element: <SayHelloLocations></SayHelloLocations>
          },
          {
            path: "estimateproject",
            element: <EstimateProject></EstimateProject>
          },
          {
            path: "schedule",
            element: <RequestSchedule></RequestSchedule>
          },
          {
            index: true,
            element: <SayHelloLocations></SayHelloLocations>
          }
        ]
      },

    ]
  },


]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProviders>
      <RouterProvider router={router} />
    </AuthProviders>
  </StrictMode>,
)
