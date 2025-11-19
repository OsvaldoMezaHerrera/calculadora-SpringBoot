package com.example.calculadoraSpringBoot;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HelloController {
    @PostMapping(
            path = "/saludo",
            //Enva informacion en formato JSON
            consumes = MediaType.APPLICATION_JSON_VALUE,
            //Devuelve informacion en formato JSON
            produces = MediaType.APPLICATION_JSON_VALUE)
    public Map<String,String> saludo(@RequestBody Map<String,String> datos){
        String numero1 = datos.get("respuesta");


        String mensaje = "resultado: "+numero1;
        return Map.of("message",mensaje);
    }
}
