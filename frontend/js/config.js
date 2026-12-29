window.API_URL = (window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1')
? 'http://localhost/Gen10_Perfiles_web/'
: 'https://kreative.alphadocere.cl';



window.API_URL_PHP = (window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1')
? 'http://localhost/Gen10_Perfiles_web/backend/'
: 'https://kreative.alphadocere.cl/backend/';

document.addEventListener("DOMContentLoaded", async () => {
  // Mostrar "Panel de administración" solo a quien tiene el rol admin_k; ocultarlo al resto
  const adminPanelLink = document.getElementById("admin-panel-link");
  if (adminPanelLink) {
    let esAdmin = false;
    try {
      const roles = JSON.parse(localStorage.getItem("roles") || "[]");
      const proyectoId = parseInt(localStorage.getItem("proyectoActual")) || 1;
      esAdmin = roles.some(r => r.proyecto_id == proyectoId && (r.nombre_rol || "").toLowerCase() === "admin_k");
    } catch (e) {
      console.error("Error leyendo roles:", e);
    }
    adminPanelLink.style.display = esAdmin ? "block" : "none";
  }

  const perfilLink = document.getElementById("perfil-link");
  const crearPerfilLink = document.getElementById("crear-perfil-link");

  if (!perfilLink) return; // Esta página no tiene el menú de perfil

  perfilLink.style.display = "none"; // "Perfil" oculto por defecto (se muestra solo si existe perfil)

  const email = localStorage.getItem("userEmail") || sessionStorage.getItem("userEmail");
  if (!email) return; // No hay sesión iniciada

  try {
    const apiUrl = window.API_URL_PHP || "http://localhost/Gen10_Perfiles_web/backend/";
    const response = await fetch(`${apiUrl}read_profile_by_email.php?email=${encodeURIComponent(email)}`);
    const result = await response.json();

    if (result.success && result.profile) {
      // El usuario YA tiene perfil: mostrar "Perfil" y ocultar "Crear mi perfil"
      perfilLink.href = `frontend/perfiles/profile-template.php?id=${result.profile.id}`;
      perfilLink.style.display = "block";
      if (crearPerfilLink) crearPerfilLink.style.display = "none";
    }
    // Si no tiene perfil, se mantiene "Crear mi perfil" visible (estado por defecto del HTML)
  } catch (error) {
    console.error("Error al buscar perfil:", error);
  }
});
