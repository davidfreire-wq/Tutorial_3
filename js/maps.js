var map = L.map("map").setView([-0.556493789728398, -84.22630976315003],7);

//---------- Bases Cartograficas
var osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png");
var googleSat= L.tileLayer('http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}').addTo(map);

//---------Diccionario de Bases Cartograficas
var baseMaps = {
		"Desactivar Mapas Base" : L.layerGroup([]),
		"Open Street Map"       : osm,
		"Google Satelite"       : googleSat
};
//Añadir el control de capas
//L.control.layers(baseMaps).addTo(map);

//---------- Cartografia
var zonas = L.geoJSON(gepoa,{
								style: cargarStyle,
								onEachFeature: popupsZonas
}).addTo(map);

console.log(zonas)

// Diccionario de la Cartografía
var layers = {
				"Zonas Protegidas": zonas
 };

//---------Controlador de capas de la Cartografia
L.control.layers(baseMaps,layers).addTo(map);

//---Agregar Controlador de Posicion Ubicacion GPS---
// https://github.com/domoritz/leaflet-locatecontrol
L.control.locate({
	               position	     : "topleft",
	               strings                 : {title: "Mostrar Ubicación"},
	               locateOptions : {maxZoom: 35},
	               flyTo	     : true
}).addTo(map);

//------------Agregar Mini Mapa de Ubicacion---------
// https://github.com/Norkart/Leaflet-MiniMap

new L.Control.MiniMap(osm, {
		position: 'bottomleft',
		toggleDisplay: true,
		minimized: true,
		strings: {showText:"Mostrar mapa de Ubicación",
		hideText: "Ocultar mapa de ubicación"	
			}

}).addTo(map)

//------------Agregar una Escala---------

L.control.scale({
	position: 'bottomright',
	imperial: false
}).addTo(map)

//------------Agregar una barra de Coordenadas---------
// https://github.com/MrMufflon/Leaflet.Coordinates
L.control.coordinates({						position:  'topright',
	decimals: 4,
	decimalSeperator:  ",",
	labelTemplateLat: "Latitud: {y}", 
	labelTemplateLng:"Longitud: {x}",
	useLatLngOrder: false,
	enableUserInput:true,
	useDMS: true
}).addTo(map)

//------------Agregar un buscador de Direcciones---------
// https://github.com/perliedman/leaflet-control-geocoder
L.Control.geocoder({
					position		: "topleft",
					placeholder		: "Buscar...",
					errorMessage	: "Dirección no encontrada"
}).addTo(map)

//---Crear un control de busqueda de atributos de una capa GeoJSON (Search-Control)----
// https://github.com/stefanocudini/leaflet-search
var searchControl = new L.Control.Search({
	layer          :    zonas,
	propertyName   : "NOMBRE",
	moveToLocation : function(latlng, title, map){
	var zoom = map.getBoundsZoom(latlng.layer.getBounds());
	map.setView(latlng, zoom)
	},
	marker         : false
});
map.addControl(searchControl);

//------------Agregar una Leyenda---------
// https://github.com/ptma/Leaflet.Legend
L.control.legend({
	title: "LEYENDA",
	position: "bottomright",
	collapsed: false,
	opacity: 1,
	legends: [{
                   			label: "MCM",
                   			type: "rectangle",
                   			fillColor: "#FF0000",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "PVL",
                   			type: "rectangle",
                   			fillColor: "#00FF00",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "PSE",
                   			type: "rectangle",
                   			fillColor: "#077818",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "GSF",
                   			type: "rectangle",
                   			fillColor: "#5F6666",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "CGM",
                   			type: "rectangle",
                   			fillColor: "#FF00FF",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "ERM",
                   			type: "rectangle",
                   			fillColor: "#00FFFF",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "BCO",
                   			type: "rectangle",
                   			fillColor: "#FF0000",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "EPE",
                   			type: "rectangle",
                   			fillColor: "#00FF00",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "ISC",
                   			type: "rectangle",
                   			fillColor: "#0000FF",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "MEM",
                   			type: "rectangle",
                   			fillColor: "#FFFF00",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "PAC",
                   			type: "rectangle",
                   			fillColor: "#F59527",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "BG1",
                   			type: "rectangle",
                   			fillColor: "#EBBED4",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "BG2",
                   			type: "rectangle",
                   			fillColor: "#0000FF",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "BG3",
                   			type: "rectangle",
                   			fillColor: "#FFFF00",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "BG4",
                   			type: "rectangle",
                   			fillColor: "#FF00FF",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
                   		{
                   			label: "BG5",
                   			type: "rectangle",
                   			fillColor: "#00FFFF",
                   			weight: 0.5,
                   			opacity: 1,
                   			fillOpacity: 1,
                   			layers: zonas,
                   			                  	},
			]
}).addTo(map);
