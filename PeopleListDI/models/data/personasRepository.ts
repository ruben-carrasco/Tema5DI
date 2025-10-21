import { injectable } from "inversify";
import { Persona } from "../entities/Persona";

// Interfaz para el metodo get Listado
export interface IRepositoryPersonas {
     getListadoCompletoPersonas(): Persona[];
}


@injectable()
export class PersonasRepository implements IRepositoryPersonas{


    getListadoCompletoPersonas(): Persona[] {


        //En un futuro, esto podría hacer llamadas a una API que nos ofreciera los datos
        return [
            new Persona(1, 'Fernando', 'Galiana Fernández'),
            new Persona(2, 'Carlos', 'Martínez López'),
            new Persona(3, 'Ana', 'Rodríguez Pérez'),
            new Persona(4, 'Miguel', 'Sánchez Ruiz'),
            new Persona(5, 'Laura', 'Torres Díaz'),
            new Persona(6, 'David', 'Moreno García'),
        ];
    }
}

// Clase con 0 personas para pruebas
@injectable()
export class PersonasRepositoryEmpty implements IRepositoryPersonas {
    getListadoCompletoPersonas(): Persona[] {
        return [];
    }
}

// Clase con 100 personas para pruebas
@injectable()
export class PersonasRepository100 implements IRepositoryPersonas {
    getListadoCompletoPersonas(): Persona[] {
        return [new Persona(1, 'Fernando', 'Galiana Fernández'),
new Persona(2, 'Carlos', 'Martínez López'),
new Persona(3, 'Ana', 'Rodríguez Pérez'),
new Persona(4, 'Miguel', 'Sánchez Ruiz'),
new Persona(5, 'Laura', 'Torres Díaz'),
new Persona(6, 'David', 'Moreno García'),
new Persona(7, 'María', 'Gómez Navarro'),
new Persona(8, 'Javier', 'Romero Castillo'),
new Persona(9, 'Sara', 'Ortega León'),
new Persona(10, 'Pablo', 'Domínguez Ramos'),
new Persona(11, 'Lucía', 'Vega Cruz'),
new Persona(12, 'Andrés', 'Jiménez Flores'),
new Persona(13, 'Elena', 'Ruiz Cabrera'),
new Persona(14, 'Raúl', 'Santos Molina'),
new Persona(15, 'Carmen', 'Iglesias Herrera'),
new Persona(16, 'Víctor', 'López Navarro'),
new Persona(17, 'Sofía', 'Martín Guerrero'),
new Persona(18, 'Alejandro', 'Serrano Gil'),
new Persona(19, 'Natalia', 'Blanco Rivas'),
new Persona(20, 'Rubén', 'Gallardo Montes'),
new Persona(21, 'Irene', 'Campos Lozano'),
new Persona(22, 'Sergio', 'Pérez Cortés'),
new Persona(23, 'Patricia', 'Reyes Bravo'),
new Persona(24, 'Jorge', 'Delgado Peña'),
new Persona(25, 'Beatriz', 'Fuentes Vega'),
new Persona(26, 'Adrián', 'Castro Roldán'),
new Persona(27, 'Cristina', 'Méndez Solís'),
new Persona(28, 'Francisco', 'Aguilar Pardo'),
new Persona(29, 'Rocío', 'Nieto Rubio'),
new Persona(30, 'Hugo', 'Benítez Caro'),
new Persona(31, 'Noelia', 'Pascual Marín'),
new Persona(32, 'Óscar', 'Durán Campos'),
new Persona(33, 'Nerea', 'Carrasco Romero'),
new Persona(34, 'Manuel', 'Lara Serrano'),
new Persona(35, 'Paula', 'Vicente Ferrer'),
new Persona(36, 'Iván', 'Ramos Gutiérrez'),
new Persona(37, 'Marta', 'Suárez Cabrera'),
new Persona(38, 'Diego', 'Ortiz Morales'),
new Persona(39, 'Clara', 'Molina Delgado'),
new Persona(40, 'Mario', 'Rubio Sánchez'),
new Persona(41, 'Eva', 'Vargas León'),
new Persona(42, 'Tomás', 'Navarro Ortega'),
new Persona(43, 'Isabel', 'Gil Herrera'),
new Persona(44, 'Alberto', 'Herrera Domínguez'),
new Persona(45, 'Pilar', 'Castillo Reyes'),
new Persona(46, 'Daniel', 'Rojas Serrano'),
new Persona(47, 'Esther', 'Morales Cruz'),
new Persona(48, 'Antonio', 'Navas Aguilar'),
new Persona(49, 'Julia', 'López Muñoz'),
new Persona(50, 'Felipe', 'Cano Rivera'),
new Persona(51, 'Lorena', 'Martí Ruiz'),
new Persona(52, 'Enrique', 'Roldán Campos'),
new Persona(53, 'Ángela', 'Del Río Torres'),
new Persona(54, 'Gabriel', 'Vega Morales'),
new Persona(55, 'Verónica', 'González Bravo'),
new Persona(56, 'Samuel', 'Román Cordero'),
new Persona(57, 'Nuria', 'Jimeno Ramos'),
new Persona(58, 'Ignacio', 'Soto Medina'),
new Persona(59, 'Celia', 'Carmona Herrera'),
new Persona(60, 'Julián', 'Gallego Ferrer'),
new Persona(61, 'Lidia', 'Garrido Sánchez'),
new Persona(62, 'Álvaro', 'León Pérez'),
new Persona(63, 'Rosa', 'Martín Torres'),
new Persona(64, 'Marcos', 'Requena Vidal'),
new Persona(65, 'Alicia', 'Aranda Gil'),
new Persona(66, 'Luis', 'Calvo Molina'),
new Persona(67, 'Patricia', 'Santos Delgado'),
new Persona(68, 'Emilio', 'Campos Navarro'),
new Persona(69, 'Teresa', 'Ortiz García'),
new Persona(70, 'Pedro', 'Gómez Morales'),
new Persona(71, 'Silvia', 'Vega Ramos'),
new Persona(72, 'Héctor', 'Gutiérrez Serrano'),
new Persona(73, 'Lucía', 'Ramos Pérez'),
new Persona(74, 'Óscar', 'Molina Ruiz'),
new Persona(75, 'Rebeca', 'Vidal Sánchez'),
new Persona(76, 'Joaquín', 'Romero Lozano'),
new Persona(77, 'Carolina', 'Navarro García'),
new Persona(78, 'Mateo', 'Torres Romero'),
new Persona(79, 'Raquel', 'Delgado Gil'),
new Persona(80, 'Vicente', 'Lara Medina'),
new Persona(81, 'Sandra', 'Morales Vega'),
new Persona(82, 'Cristian', 'Serrano López'),
new Persona(83, 'Bea', 'Méndez Rivas'),
new Persona(84, 'Álvaro', 'Campos Iglesias'),
new Persona(85, 'Nora', 'Santos Fernández'),
new Persona(86, 'Marcos', 'Cano Martínez'),
new Persona(87, 'Elisa', 'Rodríguez León'),
new Persona(88, 'Julián', 'Ruiz Torres'),
new Persona(89, 'Adriana', 'Gómez Molina'),
new Persona(90, 'Raúl', 'Serrano Navarro'),
new Persona(91, 'Cristina', 'Pérez Vargas'),
new Persona(92, 'Jorge', 'Domínguez Torres'),
new Persona(93, 'Patricia', 'Román León'),
new Persona(94, 'Iván', 'Aguilar Ruiz'),
new Persona(95, 'Nerea', 'Moreno Ferrer'),
new Persona(96, 'Mario', 'Reyes Castillo'),
new Persona(97, 'Claudia', 'Ortega Gil'),
new Persona(98, 'Andrés', 'Blanco Santos'),
new Persona(99, 'Carla', 'Garrido Ramos'),
new Persona(100, 'Felipe', 'Pardo Delgado'),
];
    }
}
