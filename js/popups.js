// Crear una función para crear un popups para la capa de GEPOA Zonas Protegidas
function popupsZonas (feature,layer) {
	if (feature.properties && feature.properties.NOMBRE){
		var  ruta_imagen = '<img src="images/zonas/'+ feature.properties.COD+'.jpg" class="popup-img-zonas"> '
		var  fotografias = "<b>Nombre: </b>" + feature.properties.NOMBRE+
			           "<br><b>Código: </b>" + feature.properties.COD+
			           "<br><b>Ecosistema Protegido: </b>" + feature.properties.CMAP_ETIQ+
			            ruta_imagen 	
		layer.bindPopup (fotografias)
	}
}

