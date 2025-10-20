//  Crear una Función para obtener un color basado en el valor de COD del GEOPOA
// https://htmlcolorcodes.com/es/
function obtenerCod(COD) {
	var colorMap = {
	                  'MCM'	: '#FF0000',  // Rojo
                    'PVL'	: '#00FF00',  // Verde
                    'PSE'	: '#077818',  // Verde1
                    'GSF'	: '#5F6666',  // Plata
                    'CGM'	: '#FF00FF',  // Magenta
                    'ERM'	: '#00FFFF',   // Cian
                    'BCO'	: '#FF0000',  // Rojo
                    'EPE'	: '#00FF00',  // Verde
                    'ISC'	: '#0000FF',  // Azul
                    'MEM'	: '#FFFF00',  // Amarillo
                    'PAC'	: '#F59527',  // Naranja
                    'BG1'	: '#EBBED4',   // Rosa
                    'BG2'	: '#0000FF',  // Azul
                    'BG3'	: '#FFFF00',  // Amarillo
                    'BG4'	: '#FF00FF',  // Magenta
                    'BG5'	: '#00FFFF'   // Cian
    };
    return colorMap[COD] || '#FFFFFF';
};

// Estilo para las características del GeoJSON
function cargarStyle(feature) {
    return {
        fillColor: obtenerCod(feature.properties.COD), // Usa el nombre de la propiedad del GeoJSON
        weight: 2,
        opacity: 1,
        color: 'white',
        dashArray: '3',
        fillOpacity: 0.7
    };
}