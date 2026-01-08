import React, { useEffect, useState } from "react";
import Sidebar from "../../../../components/shared/AdminSidebar";
import HeaderAdmin from "../../../../components/shared/AdminHeader";
import CuponTable from "../components/CuponTable";
import NewCupon from "../components/NewCupon";

const CuponPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCupon, setEditingCupon] = useState(null);
  const [empresaNombre, setEmpresaNombre] = useState("Bembos");
  const [cupones, setCupones] = useState([]);
  const [sideBarCollapsed, setSideBarCollapsed] = useState(true);

  // --- Traer nombre de empresa ---
  useEffect(() => {
    const fetchEmpresa = async () => {
      try {
        const res = await fetch("https://apidemo.cartavirtual.shop/api/empresa");
        const data = await res.json();
        if (data && data.nombre) setEmpresaNombre(data.nombre);
      } catch (error) {
        console.error("Error al obtener el nombre de la empresa:", error);
      }
    };
    fetchEmpresa();
  }, []);

  const toggleSidebar = () => {
    setSideBarCollapsed(prev => !prev)
  } 

  // --- Cargar cupones ---
  const fetchCupones = async () => {
    try {
      const res = await fetch("https://apidemo.cartavirtual.shop/api/cupon");
      const data = await res.json();
      setCupones(data);
    } catch (error) {
      console.error("Error al cargar cupones:", error);
    }
  };

  useEffect(() => {
    fetchCupones();
  }, []);

  // --- Cambiar título ---
  useEffect(() => {
    document.title = `${empresaNombre} - Administrador/Cupones`;
  }, [empresaNombre]);

  // --- Cambiar favicon ---
  useEffect(() => {
    let link = document.querySelector("link[rel*='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = "/menu.png";
  }, []);

  // --- Crear nuevo cupón ---
  const handleCreateCupon = (nuevoCupon) => {
    setCupones((prev) => [nuevoCupon, ...prev]);
    setIsModalOpen(false);
    setTimeout(() => window.location.reload(), 2000);
  };

  // --- Editar cupón ---
  const handleEditCupon = (cuponEditado) => {
    setCupones((prev) =>
      prev.map((c) => (c.id_cupon === cuponEditado.id_cupon ? cuponEditado : c))
    );
    setIsModalOpen(false);
    setTimeout(() => window.location.reload(), 2000);
  };


  return (
    <div className="min-h-screen flex bg-gray-100 relative">

      <Sidebar isCollapsed={sideBarCollapsed} toggleSidebar={toggleSidebar} />

      {/* --- CONTENIDO PRINCIPAL --- */}
      <section className="grow flex flex-col overflow-x-auto">

        {/* HEADER */}
        <HeaderAdmin toggleSidebar={toggleSidebar} />

        {/* MAIN */}
        <main className="p-4 sm:p-6 lg:p-8 overflow-x-auto relative">

          {/* Header de página */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Cupones
            </h1>

            <button
              onClick={() => {
                setEditingCupon(null);
                setIsModalOpen(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition w-full sm:w-auto"
            >
              + Crear Cupón
            </button>
          </div>

          {/* Tabla */}
          <div className=" overflow-x-auto rounded-lg">
            <CuponTable
              cupones={cupones}
              onEdit={(cupon) => {
                setEditingCupon(cupon);
                setIsModalOpen(true);
              }}
            />
          </div>

          {/* Modal */}
          <NewCupon
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            initialData={editingCupon}
            onSuccess={(nuevoCupon, isEditMode) => {
              if (isEditMode) handleEditCupon(nuevoCupon);
              else handleCreateCupon(nuevoCupon);
            }}
          />
        </main>
      </section>
    </div>
  );
};

export default CuponPage;
