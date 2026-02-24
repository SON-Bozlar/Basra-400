var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelliteHybrid_2 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_power_3 = new ol.format.GeoJSON();
var features_power_3 = format_power_3.readFeatures(json_power_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_power_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_power_3.addFeatures(features_power_3);
var lyr_power_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_power_3, 
                style: style_power_3,
                popuplayertitle: 'power',
                interactive: true,
                title: '<img src="styles/legend/power_3.png" /> power'
            });
var format_basratovpower_4 = new ol.format.GeoJSON();
var features_basratovpower_4 = format_basratovpower_4.readFeatures(json_basratovpower_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_basratovpower_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_basratovpower_4.addFeatures(features_basratovpower_4);
var lyr_basratovpower_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_basratovpower_4, 
                style: style_basratovpower_4,
                popuplayertitle: 'basra-tov — power',
                interactive: true,
                title: 'basra-tov — power'
            });
var format_basradenbasra_new__block_reference_86ac_5 = new ol.format.GeoJSON();
var features_basradenbasra_new__block_reference_86ac_5 = format_basradenbasra_new__block_reference_86ac_5.readFeatures(json_basradenbasra_new__block_reference_86ac_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_basradenbasra_new__block_reference_86ac_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_basradenbasra_new__block_reference_86ac_5.addFeatures(features_basradenbasra_new__block_reference_86ac_5);
var lyr_basradenbasra_new__block_reference_86ac_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_basradenbasra_new__block_reference_86ac_5, 
                style: style_basradenbasra_new__block_reference_86ac_5,
                popuplayertitle: 'basra-den — basra_new__block_reference_86ac',
                interactive: true,
                title: '<img src="styles/legend/basradenbasra_new__block_reference_86ac_5.png" /> basra-den — basra_new__block_reference_86ac'
            });
var format_power_6 = new ol.format.GeoJSON();
var features_power_6 = format_power_6.readFeatures(json_power_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_power_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_power_6.addFeatures(features_power_6);
var lyr_power_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_power_6, 
                style: style_power_6,
                popuplayertitle: 'power',
                interactive: true,
                title: '<img src="styles/legend/power_6.png" /> power'
            });
var format_basraextlpower_7 = new ol.format.GeoJSON();
var features_basraextlpower_7 = format_basraextlpower_7.readFeatures(json_basraextlpower_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_basraextlpower_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_basraextlpower_7.addFeatures(features_basraextlpower_7);
var lyr_basraextlpower_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_basraextlpower_7, 
                style: style_basraextlpower_7,
                popuplayertitle: 'basra-extl — power',
                interactive: true,
                title: 'basra-extl — power'
            });

lyr_OSMStandard_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_GoogleSatelliteHybrid_2.setVisible(true);lyr_power_3.setVisible(true);lyr_basratovpower_4.setVisible(true);lyr_basradenbasra_new__block_reference_86ac_5.setVisible(true);lyr_power_6.setVisible(true);lyr_basraextlpower_7.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_OSMStandard_1,lyr_GoogleSatelliteHybrid_2,lyr_power_3,lyr_basratovpower_4,lyr_basradenbasra_new__block_reference_86ac_5,lyr_power_6,lyr_basraextlpower_7];
lyr_power_3.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'power': 'power', 'line_management': 'line_management', });
lyr_basratovpower_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'power': 'power', 'line_management': 'line_management', });
lyr_basradenbasra_new__block_reference_86ac_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_power_6.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'power': 'power', 'voltage': 'voltage', 'circuits': 'circuits', 'cables': 'cables', });
lyr_basraextlpower_7.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'power': 'power', 'voltage': 'voltage', 'circuits': 'circuits', 'cables': 'cables', });
lyr_power_3.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'power': '', 'line_management': '', });
lyr_basratovpower_4.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'power': '', 'line_management': '', });
lyr_basradenbasra_new__block_reference_86ac_5.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_power_6.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'power': '', 'voltage': '', 'circuits': '', 'cables': '', });
lyr_basraextlpower_7.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'power': '', 'voltage': '', 'circuits': '', 'cables': '', });
lyr_power_3.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'power': 'no label', 'line_management': 'no label', });
lyr_basratovpower_4.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'power': 'no label', 'line_management': 'no label', });
lyr_basradenbasra_new__block_reference_86ac_5.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_power_6.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'power': 'no label', 'voltage': 'no label', 'circuits': 'no label', 'cables': 'no label', });
lyr_basraextlpower_7.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'power': 'no label', 'voltage': 'no label', 'circuits': 'no label', 'cables': 'no label', });
lyr_basraextlpower_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});