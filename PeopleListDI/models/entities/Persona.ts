export class Persona {
    private _id: number
    private _nombre: string;
    private _apellido: string;

    constructor(id: number, nombre: string, apellido: string) {
        this._id = id;
        this._nombre = nombre;
        this._apellido = apellido;
    }

    public get id() {
        return this._id;
    }

    public get nombre() {
        return this._nombre;
    }

    public set nombre(nombre: string) {
        this._nombre = nombre;
    }

    public get apellido() {
        return this._apellido;
    }

    public set apellido(apellido: string) {
        this._apellido = apellido;
    }
}