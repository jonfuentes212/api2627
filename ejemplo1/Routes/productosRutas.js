const express = require('express');
const router = express.Router();

router.get('/', fTodosProductos);
function fTodosProductos(req, res){
    console.log("---Productos---");
    console.log(req.query);
    res.status(400).json({"mensaje":"Se estan devolviendo todos los productos","query":req.query});
}
router.get('/:nombre', fDatosProductos);
function fDatosProductos(req, res){
    console.log("---Datos---");
    console.log(req.params);
}
router.get('/pedidos', fTodosPedidos);
function fTodosPedidos(req, res){
    console.log("---Pedidos---");
}
router.post('/', fNuevoProductos);
function fNuevoProductos(req, res){
    console.log("---NuevoProducto---");
    console.log(req.body);

}
module.exports = router;
