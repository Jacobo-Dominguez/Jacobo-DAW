<?php

function dump($var){
    echo '<pre>'.print_r($var,1).'</pre>';
}




function getTournamentsFromDB(){
    //Consulta a realizar:
    //'SELECT t.id AS torneo_id, t.nombre, t.juego,
    //               j.nick, i.puntos
    //        FROM torneos t
    //        LEFT JOIN inscripciones i ON i.torneo_id = t.id
    //        LEFT JOIN jugadores j ON j.id = i.jugador_id
    //        ORDER BY t.nombre, i.puntos DESC';


}
