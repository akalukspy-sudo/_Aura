// PARA CAMBIO DE MODO CLARO/OSCURO

function cambiar(){
    //busca el body y le asigna una clase o le quita la clase(toggle)
    document.body.classList.toggle("dark");
   
    if(document.body.classList.contains("dark")){
        localStorage.setItem("tema","oscuro");
    }else{
        localStorage.setItem("tema","claro");
    }
    cambiar_nombre();
}

cambiar_nombre();
if(localStorage.getItem("tema") === "oscuro"){
   document.body.classList.add("dark");
}
if(localStorage.getItem("tema") === "claro"){
   document.body.classList.add("claro");
}
//FUNCION PARA CAMBIAR DE ICONO DEPENDIENDO DEL MODO EN EL QUE SE ENCUENTRA
function cambiar_nombre(){
    if(document.body.classList.contains("dark")){
        document.getElementById('btn').innerText="🌞";
    }else{
        document.getElementById('btn').innerText="🌛";
    }
}

/*PARA QUE NO MUESTRE LA SECCION ARRIBA NI ABAJO */
function mostrarSeccion(id) {
  document.querySelectorAll("section").forEach(sec => sec.style.display = "none");
  document.getElementById(id).style.display = "block";
}

/*ABRIR MODAL IMAGENES*/
function abrir(img){
 
document.getElementById('modal').style.display="flex";
document.getElementById('imgGrande').src=img.src;

}

/*CERRAR MODAL*/
function cerrar(){
document.getElementById('modal').style.display="none";
}

/* CONTACTO DE LA SECCION CODIGO MEJORADO DE LA PAGINA EMAILJS*/
const btn = document.getElementById('button');
const chk = document.getElementById('chk1'); // checkbox de terminos y condiciones

document.getElementById('form').addEventListener('submit', function(event) {
event.preventDefault(); // evita recargar la página

 //  Verificación de campos vacíos uno por uno
  if (document.getElementById('nombre').value.trim() === "") {
    alert("⚠️ El campo 'Nombre' no puede estar vacío.");
    return;// aquí se detiene, no sigue ejecutando nada más

  }
  if (document.getElementById('apellido').value.trim() === "") {
    alert("⚠️ El campo 'Apellido' no puede estar vacío.");
    return;
  }
  if (document.getElementById('telefono').value.trim() === "") {
    alert("⚠️ El campo 'Teléfono' no puede estar vacío.");
    return;
  }
  if (document.getElementById('email').value.trim() === "") {
    alert("⚠️ El campo 'Email' no puede estar vacío.");
    return;
  }
  if (document.getElementById('mensaje').value.trim() === "") {
    alert("⚠️ El campo 'Mensaje' no puede estar vacío.");
    return;
  }
   //  Verificación de radio seleccionado 
  const consultas = document.getElementById('consultas').checked;
  const quejas = document.getElementById('quejas').checked;
  const sugerencias = document.getElementById('sugerencias').checked;

  if (!consultas && !quejas && !sugerencias) {
    alert("⚠️ Debe seleccionar un motivo de contacto.");
    return;
  }

  // Verificación del checkbox,para enviar el correo SI/NO
  if (!chk.checked) {
    alert("⚠️ Debe aceptar términos y condiciones antes de enviar.");
    return; // corta aquí, no envía nada
  }

  // Si está marcado, enviamos normalmente
  btn.value = 'Sending...';

  const serviceID = 'default_service';
  const templateID = 'template_rtlgood';

  emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      btn.value = 'Enviar';
      document.getElementById('modal').style.display="flex";
      document.getElementById('lblresultado').innerHTML="El correo fue enviado correctamente";
      /*alert("✅ El correo fue enviado correctamente");*/
    }, (err) => {
      btn.value = 'Enviar';
      alert("❌ Error al enviar: " + JSON.stringify(err));
    });
});
