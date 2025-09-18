require([
        "esri/Map",
        "esri/views/MapView",
        "esri/layers/FeatureLayer"
      ], function (Map, MapView, FeatureLayer) {
        var map = new Map({
          basemap: "gray"
        });

        var view = new MapView({
          container: "viewDiv",
          map: map
        });

   var featureLayer1 = new FeatureLayer({
           portalItem: {
            id: "14c5450526a8430298b2fa74da12c2f4"    
          } 
        });
        map.add(featureLayer1);
   
   var featureLayer2 = new FeatureLayer({
           portalItem: {
            id: "9df5e769bfe8412b8de36a2e618c7672"    
          }
        });
        map.add(featureLayer2);
   
 });