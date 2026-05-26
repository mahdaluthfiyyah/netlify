var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_pwj_1 = new ol.format.GeoJSON();
var features_pwj_1 = format_pwj_1.readFeatures(json_pwj_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pwj_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pwj_1.addFeatures(features_pwj_1);
var lyr_pwj_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pwj_1, 
                style: style_pwj_1,
                popuplayertitle: 'pwj',
                interactive: true,
    title: 'pwj<br />\
    <img src="styles/legend/pwj_1_0.png" /> rendah<br />\
    <img src="styles/legend/pwj_1_1.png" /> sedang<br />\
    <img src="styles/legend/pwj_1_2.png" /> tinggi<br />\
    <img src="styles/legend/pwj_1_3.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_pwj_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_pwj_1];
lyr_pwj_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'jml_penduduk': 'jml_penduduk', 'luas_km2': 'luas_km2', 'kepadatan': 'kepadatan', 'kelas': 'kelas', });
lyr_pwj_1.set('fieldImages', {'OBJECTID': 'Range', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'jml_penduduk': 'TextEdit', 'luas_km2': 'TextEdit', 'kepadatan': 'TextEdit', 'kelas': 'TextEdit', });
lyr_pwj_1.set('fieldLabels', {'OBJECTID': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'jml_penduduk': 'no label', 'luas_km2': 'no label', 'kepadatan': 'no label', 'kelas': 'no label', });
lyr_pwj_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});