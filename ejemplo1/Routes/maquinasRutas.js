const express = require('express');
const router = express.Router();
const maquina = require('../maquina.json');

router.get('/nombre', f_nombre);
function f_nombre(req, res) {
    res.status(200).json({"nombre":maquina.Nombre });
}

router.get('/inventario', f_inventario);
function f_inventario(req, res) {
    res.status(200).json({"Inventario": maquina.Inventario });
}

router.get('/pagos', f_pagos);
function f_pagos(req, res) {
    let pagos =  maquina.Configuracion.Pago;
    let pagosH = {};
    for (let key in pagos) {
        if (pagos[key].habilitado){
            pagosH[key] = (pagos[key]);
        }
    }
    res.status(200).json({"Pagos": pagosH});
}

router.get('/monedas', f_monedas);
function f_monedas(req, res) {
    if(maquina.Configuracion.Pago.efectivo.habilitado) {
        res.status(200).json({"Monedas aceptadas": maquina.Configuracion.Pago.efectivo.monedas});
    }else{
        res.status(200).json({"Mensaje": "Efectivo desabilitado"});
    }
}
router.get('/billetes', f_billetes);
function f_billetes(req, res) {
    if(maquina.Configuracion.Pago.efectivo.habilitado) {
        res.status(200).json({"Billetes aceptados": maquina.Configuracion.Pago.efectivo.billetes});
    }else{
        res.status(200).json({"Mensaje": "Efectivo desabilitado"});
    }
}

router.post('/inventario', f_nuevoProducto);
function f_nuevoProducto(req, res) {
    let nuevoProducto = req.body;
    maquina.Inventario.push(nuevoProducto);
    res.status(200).json({"Mensaje": "Producto añadido"});
}

router.patch('/pagos/:modoPago', f_habilitar);
function f_habilitar(req, res) {
   let modoPago =req.params.modoPago;
   let estado = req.body.habilitado;
    maquina.Configuracion.Pago[modoPago].habilitado = estado;
    res.status(200).json({"Mensaje": "estado actualizado"});
}

router.delete('/inventario', f_eliminarProducto);
function f_eliminarProducto(req, res) {
    let codigo = req.body.codigo;
    for (let key in maquina.Inventario) {
        if (maquina.Inventario[key].Producto.codigo == codigo) {
            console.log(maquina.Inventario[key].Producto.codigo);
            maquina.Inventario.splice(key,1)
        }
    }
    res.status(200).json({"Mensaje": "producto eliminado"});
}

module.exports = router;
