<?php

function dump($var){
    echo '<pre>'.print_r($var,1).'</pre>';
}




function getVideoGamesFromDB(){
    //Consulta a realizar:
    //'SELECT t.id AS tienda_id, t.nombre, t.ciudad,
    //               v.titulo, s.cantidad
    //        FROM tiendas t
    //        LEFT JOIN stock s ON s.tienda_id = t.id
    //        LEFT JOIN videojuegos v ON v.id = s.videojuego_id
    //        ORDER BY t.nombre, v.titulo';


}
