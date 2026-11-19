 
    let maptoken=mapToken
    console.log(maptoken);
    mapboxgl.accessToken=maptoken;
    const map = new mapboxgl.Map({
        // accessToken: 'pk.eyJ1IjoiYW5raXRoYWFzaGV0dHkiLCJhIjoiY213bHo5ZDViMDBrejMyb25rZWxzMDE3NyJ9.kq51nlVRhyJpJefTEoh7xw',
        container: 'map', // container ID
        center: coordinate, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });
     console.log(coordinate);
    const marker1 = new mapboxgl.Marker({color:'red'})
        .setLngLat(coordinate)
        .setPopup(new mapboxgl.Popup({offset: 25})
        .setHTML(`<h4>${locations}</h4><p>Exact Location provided  after booking</p>`)
        .setMaxWidth("300px")
        .addTo(map))
        .addTo(map);

 
       