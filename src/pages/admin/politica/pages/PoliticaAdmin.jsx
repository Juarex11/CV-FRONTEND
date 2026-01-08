import React, { useEffect, useState } from "react";
import Sidebar from "../../../../components/shared/AdminSidebar";
import HeaderAdmin from "../../../../components/shared/AdminHeader";
import PoliticaComponent from "../components/PoliticaComponents";

const PoliticaAdmin = () => {
  const [empresaNombre, setEmpresaNombre] = useState("Mi Empresa");
  const [sideBarCollapsed, setSidebarCollapsed] = useState(true)

  const toggleSidebar =() => {
    setSidebarCollapsed(prev => !prev)
  }

  // --- Obtener nombre de la empresa ---
  useEffect(() => {
    const fetchEmpresa = async () => {
      try {
        const res = await fetch("https://apidemo.cartavirtual.shop/api/empresa");
        const data = await res.json();
        if (data && data.nombre) setEmpresaNombre(data.nombre);
      } catch (error) {
        console.error("Error al obtener nombre de empresa:", error);
      }
    };
    fetchEmpresa();
  }, []);

  // --- Título de pestaña ---
  useEffect(() => {
    document.title = `${empresaNombre} - Administrador/Políticas`;
  }, [empresaNombre]);

  // --- Favicon ---
  useEffect(() => {
    let link = document.querySelector("link[rel*='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = "/menu.png";
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar isCollapsed={sideBarCollapsed} toggleSidebar={toggleSidebar} />

      {/* Contenido */}
      <div className="max-h-screen flex flex-col overflow-y-auto grow">
        <HeaderAdmin toggleSidebar={toggleSidebar} />
        <main className="flex-grow p-5 overflow-y-auto lg:p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Gestion de Políticas</h1>
          <PoliticaComponent />
        </main>
      </div>
    </div>
  );
};

export default PoliticaAdmin;
