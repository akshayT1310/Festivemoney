import{Routes,Route}from"react-router-dom";import Layout from"./components/Layout.jsx";
import{Home,Category,Legal,NotFound}from"./pages/Pages.jsx";import Admin from"./pages/Admin.jsx";
export default function App(){return<Routes><Route element={<Layout/>}>
<Route path="/" element={<Home/>}/><Route path="/loans/:slug" element={<Category/>}/>
<Route path="/about" element={<Legal page="about"/>}/><Route path="/contact" element={<Legal page="contact"/>}/>
<Route path="/privacy" element={<Legal page="privacy"/>}/><Route path="/terms" element={<Legal page="terms"/>}/>
<Route path="/disclaimer" element={<Legal page="disclaimer"/>}/><Route path="/admin" element={<Admin/>}/>
<Route path="*" element={<NotFound/>}/></Route></Routes>}
